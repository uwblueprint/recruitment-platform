import {
  Op,
  Order,
  OrderItem,
  WhereOptions,
  IncludeOptions,
  col,
  literal,
  Transaction,
} from "sequelize";
import getApplicantsWithRoleConflict from "../../utilities/roleConflictUtils";
import { sequelize } from "../../models";
import Applicant from "../../models/applicant.model";
import ApplicantRecord from "../../models/applicantRecord.model";
import FirebaseFile from "../../models/firebaseFile.model";
import InterviewDelegation from "../../models/interviewDelegation.model";
import InterviewGroup from "../../models/interviewGroup.model";
import InterviewedApplicantRecord from "../../models/interviewedApplicantRecord.model";
import User from "../../models/user.model";
import Position from "../../models/position.model";
import {
  CreateInterviewDelegationDTO,
  ApplicationStatusEnum,
  DashboardView,
  DashboardViewEnum,
  InterviewDashboardCountsDTO,
  DashboardFilters,
  InterviewDashboardRowDTO,
  InterviewDashboardSidePanelDTO,
  InterviewDashboardSortBy,
  InterviewDashboardSortByEnum,
  InterviewDelegationDTO,
  InterviewInviteDTO,
  InterviewGroupStatus,
  InterviewInvitesFilters,
  InterviewInvitesCountsDTO,
  InterviewUnmatchedApplicantsByPositionDTO,
  InterviewedApplicantsDTO,
  InterviewGroupStatusEnum,
  InterviewStatusEnum,
  InterviewNotesDTO,
  InterviewPairingsDTO,
  UserDTO,
} from "../../types";
import { CreateFirebaseFileDTO } from "../../types/firebaseFile";
import InterviewedApplicantRecordsService from "./interviewedApplicantRecordService";
import {
  toInterviewDashboardRowDTO,
  toInterviewDashboardSidePanelDTO,
  toInterviewedApplicantDTO,
  toInterviewNotesDTO,
  toUserDTO,
  toInterviewInviteDTO,
  toInterviewUnmatchedApplicantsByPositionDTO,
} from "../../utilities/dtoUtils";
import {
  buildApplicantRecordWhere,
  buildDepartmentPositionInclude,
  buildApplicantWhere,
} from "../../utilities/dashboardFilterUtils";
import { getErrorMessage } from "../../utilities/errorUtils";
import logger from "../../utilities/logger";
import IInterviewCompositeService from "../interfaces/IInterviewCompositeService";
import FileStorageService from "./fileStorageService";
import FirebaseFileService from "./firebaseFileService";
import InterviewDelegationService from "./interviewDelegationService";
import InterviewGroupService from "./interviewGroupService";
import IFirebaseFileService from "../interfaces/IFirebaseFileService";
import IInterviewDelegationService from "../interfaces/IInterviewDelegationService";
import {
  INTERVIEW_NOTES_ACCEPTED_EXTENSION,
  INTERVIEW_NOTES_ACCEPTED_MIME_TYPE,
  INTERVIEW_NOTES_STORAGE_PREFIX,
} from "../../constants/interviewNotes";
import IInterviewGroupService from "../interfaces/IInterviewGroupService";
import IInterviewedApplicantRecordsService from "../interfaces/IInterviewedApplicantRecordService";

const buildInterviewDashboardWhere = async (
  view?: DashboardView,
  filters?: DashboardFilters,
): Promise<WhereOptions> => {
  // Resolve matching IDs separately so the hasMany join cannot duplicate rows
  // or interfere with pagination and interviewer sorting in the main query.
  const conflictingRecords =
    view === DashboardViewEnum.CONFLICTS
      ? await InterviewedApplicantRecord.findAll({
          attributes: ["applicant_record_id"],
          include: [
            {
              model: InterviewDelegation,
              as: "interview_delegations",
              attributes: [],
              required: true,
              where: { interview_has_conflict: { [Op.ne]: null } },
            },
          ],
          raw: true,
        })
      : undefined;

  const dashboardWhere: WhereOptions = {
    status: {
      [Op.in]: [
        ApplicationStatusEnum.INTERVIEWED,
        ApplicationStatusEnum.SELECTED,
        ApplicationStatusEnum.OFFERED,
      ],
    },
    ...(view === DashboardViewEnum.SHORTLISTED
      ? { is_shortlisted_for_offer: true }
      : {}),
    ...(conflictingRecords
      ? {
          id: {
            [Op.in]: [
              ...new Set(
                conflictingRecords.map((record) => record.applicant_record_id),
              ),
            ],
          },
        }
      : {}),
  };

  // AND-ed rather than spread so an application status filter narrows the
  // interviewed/selected set instead of replacing it.
  return {
    [Op.and]: [dashboardWhere, buildApplicantRecordWhere(filters)],
  };
};

function buildInterviewScoreWhere(
  filters?: DashboardFilters,
): WhereOptions | undefined {
  if (!filters?.scoreRanges?.length) {
    return undefined;
  }

  const scoreConditions: WhereOptions[] = [];
  filters.scoreRanges.forEach((range) => {
    if (range === "gt_15") {
      scoreConditions.push({ score: { [Op.gt]: 15 } });
    } else if (range === "10_15") {
      scoreConditions.push({ score: { [Op.between]: [10, 15] } });
    } else if (range === "5_10") {
      scoreConditions.push({ score: { [Op.between]: [5, 10] } });
    } else if (range === "lt_5") {
      scoreConditions.push({ score: { [Op.lt]: 5 } });
    }
  });

  return scoreConditions.length
    ? { ...(({ [Op.or]: scoreConditions } as unknown) as WhereOptions) }
    : undefined;
}

const READY_INVITE_STATUSES = [
  InterviewGroupStatusEnum.AVAILABILITY_PENDING,
  InterviewGroupStatusEnum.READY_TO_INTERVIEW,
];

const buildInterviewInvitesWhere = (
  status?: InterviewGroupStatus[],
  filters?: InterviewInvitesFilters,
): WhereOptions => {
  const result: WhereOptions = {
    ...(status?.length ? { status: { [Op.in]: status } } : {}),
  };
  const search = filters?.search?.trim();
  if (search) {
    const pattern = `%${search.replace(/[\\%_]/g, "\\$&")}%`;
    return {
      ...result,
      [Op.and]: [
        literal(`EXISTS (
      SELECT 1 FROM interview_delegations d
      JOIN users u ON u.id = d.interviewer_id
      WHERE d.group_id = "InterviewGroup".id
        AND (u.first_name || ' ' || u.last_name) ILIKE ${sequelize.escape(
          pattern,
        )}
    )`),
      ],
    };
  }
  return result;
};

const buildInterviewInviteApplicantRecordWhere = (
  filters?: InterviewInvitesFilters,
): WhereOptions => {
  const result: WhereOptions = {};
  if (filters?.positions?.length) {
    result.position = { [Op.in]: filters.positions };
  }
  return result;
};

const buildInterviewInvitePositionInclude = (
  filters?: InterviewInvitesFilters,
): IncludeOptions[] => {
  if (!filters?.positions?.length) return [];

  // Match groups without restricting the members loaded by the team association.
  return [
    {
      model: InterviewDelegation,
      as: "interview_delegations",
      attributes: [],
      required: true,
      include: [
        {
          model: InterviewedApplicantRecord,
          as: "interviewed_applicant_record",
          attributes: [],
          required: true,
          // Keep these joins in Sequelize's group-existence subquery so LIMIT
          // applies to groups rather than matching delegation rows.
          duplicating: true,
          include: [
            {
              model: ApplicantRecord,
              as: "applicant_record",
              attributes: [],
              required: true,
              duplicating: true,
              where: buildInterviewInviteApplicantRecordWhere(filters),
            },
          ],
        },
      ],
    },
  ];
};

const Logger = logger(__filename);

const interviewDelegationsService: IInterviewDelegationService = new InterviewDelegationService();

const interviewGroupService: IInterviewGroupService = new InterviewGroupService();

// Inline-initialized so this class's constructor stays parameter-less. Other
// devs working on this same composite service can append methods without
// having to reconcile constructor signatures.
// TODO(workstream B follow-up / firebase sync): the bucket name is read from
// `FIREBASE_STORAGE_DEFAULT_BUCKET`. Until the real interview-notes bucket is
// wired up, this points at whatever bucket the rest of the app uses (see
// `entityResolvers.ts`). The upload code path will hit firebase at runtime;
// confirm with partner before merging.
const interviewNotesBucket = process.env.FIREBASE_STORAGE_DEFAULT_BUCKET || "";
const interviewNotesFileStorageService = new FileStorageService(
  interviewNotesBucket,
);
const firebaseFileService: IFirebaseFileService = new FirebaseFileService(
  interviewNotesFileStorageService,
);
const interviewedApplicantRecordsService: IInterviewedApplicantRecordsService = new InterviewedApplicantRecordsService();

type InterviewerAssignment = {
  interviewedApplicantRecordId: string;
  interviewer1?: number;
  interviewer2?: number;
};

/** Assign a unique key to each interviewer group - this should be indifferent to ordering of the interviewers. */
function interviewerTeamKey(a: InterviewerAssignment): string {
  const ids = [a.interviewer1, a.interviewer2].filter(
    (x): x is number => x !== undefined,
  );
  if (ids.length === 0) {
    throw new Error(
      "No interviewers assigned to this interviewed applicant record.",
    );
  }
  if (ids.length === 1) {
    return `solo:${ids[0]}`;
  }

  // Order the interviewers so that the smaller ID is first.
  const [x, y] = ids[0] <= ids[1] ? [ids[0], ids[1]] : [ids[1], ids[0]];
  return `pair:${x}|${y}`;
}

function dedupeUsersById(users: User[]): User[] {
  const seen = new Set<number>();
  return users.filter((user) => {
    if (seen.has(user.id)) {
      return false;
    }
    seen.add(user.id);
    return true;
  });
}

/**
 * Builds the ORDER BY clause for the interview dashboard query.
 *
 * Interviewers are a hasMany loaded via `separate: true`, so their names are
 * not in the main query and a plain ORDER BY can't reference them. Instead,
 * order by the Nth interviewer's "last first" name via a correlated subquery
 * (LIMIT 1 OFFSET idx mirrors how interviewers[idx] is picked in the DTO).
 * Sorting in SQL means it runs *before* LIMIT/OFFSET, so the right rows land
 * on each page — sorting the returned page in JS would only order within a
 * page, since the DB would already have chosen the page by id.
 * Records missing that interviewer yield a NULL from the subquery, which the
 * NULLS LAST direction keeps at the bottom; id is a stable tiebreak.
 * NULLS LAST also keeps missing scores at the bottom in either direction,
 * matching the review dashboard.
 */
function buildInterviewDashboardOrder(
  sortBy?: InterviewDashboardSortBy,
  sortAscending?: boolean,
): Order {
  const direction =
    sortAscending === false ? "DESC NULLS LAST" : "ASC NULLS LAST";

  const sortColumnMap: Record<
    Exclude<InterviewDashboardSortBy, "INTERVIEWER_1" | "INTERVIEWER_2">,
    OrderItem
  > = {
    FIRST_NAME: [col("applicant.first_name"), direction],
    LAST_NAME: [col("applicant.last_name"), direction],
    POSITION: ["position", direction],
    INTERVIEW_SCORE: [col("interviewed_applicant_record.score"), direction],
    APPLICATION_STATUS: ["status", direction],
  };

  if (
    sortBy === InterviewDashboardSortByEnum.INTERVIEWER_1 ||
    sortBy === InterviewDashboardSortByEnum.INTERVIEWER_2
  ) {
    const idx = sortBy === InterviewDashboardSortByEnum.INTERVIEWER_1 ? 0 : 1;
    return [
      [
        literal(`(
          SELECT u."last_name" || ' ' || u."first_name"
          FROM "interviewed_applicant_records" AS iar
          JOIN "interview_delegations" AS d
            ON d."interviewed_applicant_record_id" = iar."id"
          JOIN "users" AS u ON u."id" = d."interviewer_id"
          WHERE iar."applicant_record_id" = "ApplicantRecord"."id"
          ORDER BY d."createdAt" ASC, d."interviewer_id" ASC
          LIMIT 1 OFFSET ${idx}
        )`),
        direction,
      ],
      ["id", "ASC"],
    ];
  }
  if (sortBy) {
    return [sortColumnMap[sortBy], ["id", "ASC"]];
  }
  return [["id", "ASC"]];
}

class InterviewCompositeService implements IInterviewCompositeService {
  private interviewedApplicantRecordsService = new InterviewedApplicantRecordsService();

  /* eslint-disable class-methods-use-this */
  async getInterviewDashboard(
    pageNumber: number,
    resultsPerPage: number,
    sortBy?: InterviewDashboardSortBy,
    sortAscending?: boolean,
    view?: DashboardView,
    filters?: DashboardFilters,
  ): Promise<InterviewDashboardRowDTO[]> {
    try {
      if (
        !Number.isInteger(pageNumber) ||
        pageNumber < 1 ||
        !Number.isInteger(resultsPerPage) ||
        resultsPerPage < 1
      ) {
        throw new Error(
          "pageNumber and resultsPerPage must be positive integers",
        );
      }

      const interviewScoreWhere = buildInterviewScoreWhere(filters);

      const applicantRecords = await ApplicantRecord.findAll({
        attributes: [
          "id",
          "applicant_id",
          "position",
          "status",
          "is_applicant_flagged",
        ],
        where: await buildInterviewDashboardWhere(view, filters),
        include: [
          ...buildDepartmentPositionInclude(filters),
          {
            attributes: ["first_name", "last_name"],
            model: Applicant,
            required: true,
            where: buildApplicantWhere(filters),
          },
          {
            attributes: ["id", "applicant_record_id", "score"],
            model: InterviewedApplicantRecord,
            as: "interviewed_applicant_record",
            required: interviewScoreWhere !== undefined,
            where: interviewScoreWhere,
            include: [
              {
                attributes: [
                  "interviewed_applicant_record_id",
                  "interviewer_id",
                  "interview_has_conflict",
                  "createdAt",
                ],
                model: InterviewDelegation,
                as: "interview_delegations",
                // separate: true runs the hasMany as its own query, so the main
                // query is left with plain single-row joins — Sequelize won't
                // wrap it in a subquery, which lets ORDER BY reference the
                // "applicant" and "interviewed_applicant_record" tables
                // directly. This order must stay in sync with the correlated
                // subquery in buildInterviewDashboardOrder so that
                // "interviewer N" means the same row in both places.
                separate: true,
                order: [
                  ["createdAt", "ASC"],
                  ["interviewer_id", "ASC"],
                ] as Order,
                include: [
                  {
                    attributes: [
                      "id",
                      "first_name",
                      "last_name",
                      "email",
                      "position",
                      "role",
                      "is_archived",
                    ],
                    model: User,
                    as: "interviewer",
                  },
                ],
              },
            ],
          },
        ],
        order: buildInterviewDashboardOrder(sortBy, sortAscending),
        limit: resultsPerPage,
        offset: (pageNumber - 1) * resultsPerPage,
      });

      const conflictingApplicantIds = await getApplicantsWithRoleConflict(
        applicantRecords.map((record) => record.applicant_id),
      );
      return applicantRecords.map((record) =>
        toInterviewDashboardRowDTO(
          record,
          conflictingApplicantIds.has(record.applicant_id),
        ),
      );
    } catch (error: unknown) {
      Logger.error(
        `Failed to get interview dashboard. Reason = ${getErrorMessage(error)}`,
      );
      throw error;
    }
  }

  async getInterviewDashboardCounts(
    filters?: DashboardFilters,
  ): Promise<InterviewDashboardCountsDTO> {
    const interviewScoreWhere = buildInterviewScoreWhere(filters);
    const countView = async (view: DashboardView) =>
      ApplicantRecord.count({
        where: await buildInterviewDashboardWhere(view, filters),
        include: [
          ...buildDepartmentPositionInclude(filters),
          {
            model: Applicant,
            required: true,
            attributes: [],
            where: buildApplicantWhere(filters),
          },
          {
            model: InterviewedApplicantRecord,
            as: "interviewed_applicant_record",
            attributes: [],
            required: interviewScoreWhere !== undefined,
            where: interviewScoreWhere,
          },
        ],
      });
    const [all, shortlisted, conflicts] = await Promise.all([
      countView(DashboardViewEnum.ALL),
      countView(DashboardViewEnum.SHORTLISTED),
      countView(DashboardViewEnum.CONFLICTS),
    ]);
    return { all, shortlisted, conflicts };
  }

  async getInterviewDashboardSidePanel(
    applicantRecordId: string,
  ): Promise<InterviewDashboardSidePanelDTO> {
    try {
      const applicantRecord = await ApplicantRecord.findByPk(
        applicantRecordId,
        {
          attributes: [
            "id",
            "applicant_id",
            "position",
            "status",
            "skill_category",
            "is_applicant_flagged",
            "is_shortlisted_for_offer",
          ],
          include: [
            {
              attributes: [
                "first_name",
                "last_name",
                "term",
                "program",
                "resume_url",
              ],
              model: Applicant,
              required: true,
            },
            {
              attributes: [
                "id",
                "applicant_record_id",
                "score",
                "interview_json",
                "status",
                "interview_date",
              ],
              model: InterviewedApplicantRecord,
              as: "interviewed_applicant_record",
              include: [
                {
                  attributes: [
                    "interviewed_applicant_record_id",
                    "interviewer_id",
                  ],
                  model: InterviewDelegation,
                  as: "interview_delegations",
                  // NOTE: fetched in its own query. Joining this deep generates column
                  //       aliases longer than Postgres' 63 character identifier limit
                  //       (e.g. `interviewed_applicant_record.interview_delegations.interviewer.first_name`),
                  //       which get truncated and leave the interviewer unmapped.
                  separate: true,
                  order: [["interviewer_id", "ASC"]],
                  include: [
                    {
                      attributes: { exclude: ["createdAt", "updatedAt"] },
                      model: User,
                      as: "interviewer",
                    },
                  ],
                },
              ],
            },
          ],
        },
      );

      if (!applicantRecord) {
        throw new Error(
          `ApplicantRecord with ID ${applicantRecordId} not found`,
        );
      }

      const conflictingApplicantIds = await getApplicantsWithRoleConflict([
        applicantRecord.applicant_id,
      ]);

      return toInterviewDashboardSidePanelDTO(
        applicantRecord,
        conflictingApplicantIds.has(applicantRecord.applicant_id),
      );
    } catch (error: unknown) {
      Logger.error(
        `Failed to get interview dashboard side panel for applicant record ${applicantRecordId}. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }

  async getInterviewedApplicantsByUserId(
    userId: string,
  ): Promise<InterviewedApplicantsDTO[]> {
    try {
      const interviewedRecords = await InterviewedApplicantRecord.findAll({
        attributes: ["applicant_record_id", "status"],
        include: [
          {
            model: InterviewDelegation,
            as: "interview_delegations",
            required: true,
            where: { interviewer_id: Number(userId) },
            attributes: [],
          },
          {
            model: ApplicantRecord,
            required: true,
            include: [
              {
                model: Applicant,
                required: true,
                attributes: ["first_name", "last_name"],
              },
            ],
          },
        ],
      });

      return interviewedRecords.map(toInterviewedApplicantDTO);
    } catch (error: unknown) {
      Logger.error(`Failed to fetch. Reason = ${getErrorMessage(error)}`);
      throw error;
    }
  }

  async getInterviewedPairingsByUserId(
    userId: string,
  ): Promise<InterviewPairingsDTO[]> {
    try {
      const userGroupRows = await InterviewDelegation.findAll({
        where: { interviewer_id: Number(userId) },
        attributes: ["group_id"],
      });

      if (userGroupRows.length === 0) {
        return [];
      }

      // dedupe groupIds, although each groupId should have a unique set of interviewers, the database design does not guarantee this.
      const groupIds = [...new Set(userGroupRows.map((row) => row.group_id))];

      const interviewGroups = await InterviewGroup.findAll({
        where: { id: { [Op.in]: groupIds } },
        attributes: ["id", "status"],
        include: [
          {
            model: InterviewDelegation,
            as: "interview_delegations",
            required: true,
            include: [{ model: User, as: "interviewer" }],
          },
        ],
      });

      return interviewGroups.map((group) => ({
        interviewedGroupId: group.id,
        interviewGroupStatus: group.status,
        groupMembers: dedupeUsersById(
          (group.interview_delegations ?? []).map((d) => d.interviewer),
        ).map((user) => toUserDTO(user)),
      }));
    } catch (error: unknown) {
      Logger.error(`Failed to fetch. Reason = ${getErrorMessage(error)}`);
      throw error;
    }
  }

  async getInterviewersByGroupId(groupId: string): Promise<UserDTO[]> {
    try {
      const delegations = await InterviewDelegation.findAll({
        where: { group_id: groupId },
        include: {
          model: User,
          as: "interviewer",
        },
      });

      const interviewers = delegations.map(
        (delegation) => delegation.interviewer,
      );
      if (interviewers.length === 0) {
        return [];
      }

      return dedupeUsersById(interviewers).map((user) => toUserDTO(user));
    } catch (error: unknown) {
      Logger.error(
        `Failed to get interview delegations by groupId. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }

  /**
   * Assignment logic matches {@link ReviewCompositeService.delegateReviewers}:
   * per position, circular user list with `undefined` sentinel when count is odd;
   * each record consumes two consecutive FSM slots for its two interviewers.
   * Interview groups are deduped by interviewer team so identical pairs share `groupId`.
   * Only "Selected" applicants that have no interviewers yet are assigned.
   */
  async delegateInterviewers(
    positions: string[],
    transaction?: Transaction,
  ): Promise<InterviewDelegationDTO[]> {
    try {
      // Get all users by position.
      const groups = (
        await User.findAll({
          attributes: { exclude: ["createdAt", "updatedAt"] },
          where: { position: { [Op.in]: positions }, is_archived: false },
          order: [["id", "ASC"]],
          transaction,
        })
      ).reduce((map, user) => {
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        const pos = user.position!;
        const arr = map.get(pos) ?? [];
        arr.push(user.id);
        map.set(pos, arr);
        return map;
      }, new Map<string, number[]>());

      // Build the FSM.
      const FSM = new Map<string, [number, (number | undefined)[]]>(
        positions.map((title) => [title, [0, groups.get(title) ?? []]]),
      );

      Array.from(FSM.entries()).forEach(([title, [, userIds]]) => {
        if (userIds.length === 0) {
          throw new Error(`Invalid amount of users with position ${title}.`);
        }
        if (userIds.length % 2 !== 0) {
          userIds.push(undefined);
        }
      });

      // Get the selected applicants for the given positions.
      const selectedRecords = await InterviewedApplicantRecord.findAll({
        attributes: ["id"],
        include: [
          {
            model: ApplicantRecord,
            attributes: ["position"],
            where: {
              position: { [Op.in]: positions },
              status: ApplicationStatusEnum.SELECTED,
            },
          },
          { model: InterviewDelegation, attributes: ["interviewer_id"] },
        ],
        // Not `id`: it is random, and a retry should assign the same people.
        order: [["applicant_record_id", "ASC"]],
        transaction,
      });
      // Archived interviewers count too: without a term filter, ignoring them
      // would reopen past terms' finished interviews.
      const interviewedApplicantRecords = selectedRecords.filter(
        (record) => !record.interview_delegations?.length,
      );

      // Round robin the interviewers for each interviewed applicant record.
      const assignments: InterviewerAssignment[] = [];

      interviewedApplicantRecords.forEach((record) => {
        const position = record.applicant_record?.position;
        if (!position || !FSM.has(position)) {
          return;
        }

        /* eslint-disable @typescript-eslint/no-non-null-assertion */
        const [count, userIds] = FSM.get(position)!;
        let newCount = count;
        const assigned1 = FSM.get(position)![1][newCount];
        newCount += 1;
        newCount %= FSM.get(position)![1].length;
        const assigned2 = FSM.get(position)![1][newCount];
        newCount += 1;
        newCount %= FSM.get(position)![1].length;
        FSM.set(position, [newCount, userIds]);

        if (assigned1 === undefined && assigned2 === undefined) {
          return;
        }

        assignments.push({
          interviewedApplicantRecordId: record.id,
          interviewer1: assigned1,
          interviewer2: assigned2,
        });
      });

      if (assignments.length === 0) {
        return [];
      }

      // Dedupe the team keys to avoid creating duplicate interview groups.
      const dedupedTeamKeys = [...new Set(assignments.map(interviewerTeamKey))];

      // Create the interview groups.
      const createdGroups = await interviewGroupService.bulkCreateInterviewGroups(
        dedupedTeamKeys.map(() => ({
          status: InterviewGroupStatusEnum.AVAILABILITY_PENDING,
        })),
        transaction,
      );

      // Map delegated assignments to a singular group ID.
      const groupIdByTeamKey = dedupedTeamKeys.reduce<Record<string, string>>(
        (acc, teamKey, i) => {
          acc[teamKey] = createdGroups[i].id;
          return acc;
        },
        {},
      );

      // Create the interview delegations.
      const delegations: CreateInterviewDelegationDTO[] = assignments.flatMap(
        (a) => {
          const groupId = groupIdByTeamKey[interviewerTeamKey(a)];
          const row: CreateInterviewDelegationDTO[] = [];
          if (a.interviewer1 !== undefined) {
            row.push({
              interviewedApplicantRecordId: a.interviewedApplicantRecordId,
              interviewerId: String(a.interviewer1),
              groupId,
            });
          }
          if (a.interviewer2 !== undefined) {
            row.push({
              interviewedApplicantRecordId: a.interviewedApplicantRecordId,
              interviewerId: String(a.interviewer2),
              groupId,
            });
          }
          return row;
        },
      );

      return await interviewDelegationsService.bulkCreateInterviewDelegations(
        delegations,
        transaction,
      );
    } catch (error: unknown) {
      Logger.error(
        `Failed to delegate interviewers. Reason = ${getErrorMessage(error)}`,
      );
      throw error;
    }
  }

  async reassignInterviewer(
    applicantRecordId: string,
    oldInterviewerId: string,
    newInterviewerId: string,
  ): Promise<InterviewDelegationDTO> {
    if (oldInterviewerId === newInterviewerId) {
      throw new Error(
        `Cannot reassign interviewer ${oldInterviewerId} to the same interviewer`,
      );
    }

    const transaction = await sequelize.transaction();
    try {
      // 1. Find the interview record for the selected applicant.
      const interviewedApplicantRecord = await InterviewedApplicantRecord.findOne(
        {
          where: { applicant_record_id: applicantRecordId },
          transaction,
        },
      );
      if (!interviewedApplicantRecord) {
        throw new Error(
          `No interviewed applicant record found for applicantRecordId: ${applicantRecordId}`,
        );
      }

      // 2. Find the old interviewer's delegation and its group.
      // We assume that there exists only one delegation for this applicant and interviewer - this is not enforced by the database schema, but is a business rule.
      const oldDelegation = await InterviewDelegation.findOne({
        where: {
          interviewed_applicant_record_id: interviewedApplicantRecord.id,
          interviewer_id: Number(oldInterviewerId),
        },
        transaction,
      });
      if (!oldDelegation) {
        throw new Error(
          `No interview delegation found for interviewedApplicantRecordId: ${interviewedApplicantRecord.id} and interviewerId: ${oldInterviewerId}`,
        );
      }
      // 3. Load this applicant's delegations in that group and reject a duplicate assignment.
      // A group may serve multiple applicants; only this applicant's partners will move.
      const delegations = await InterviewDelegation.findAll({
        where: {
          interviewed_applicant_record_id: interviewedApplicantRecord.id,
          group_id: oldDelegation.group_id,
        },
        transaction,
      });
      if (
        delegations.some(
          (delegation) =>
            delegation.interviewer_id === Number(newInterviewerId),
        )
      ) {
        throw new Error(
          `Interviewer ${newInterviewerId} is already assigned to applicantRecordId: ${applicantRecordId}`,
        );
      }

      // 4. Build the desired team: the existing partners plus the new interviewer.
      const getNextInterviewerIds = (): number[] => {
        const partnerDelegations = delegations.filter(
          (delegation) =>
            delegation.interviewer_id !== Number(oldInterviewerId),
        );
        const partnerIds = partnerDelegations.map(
          (partner) => partner.interviewer_id,
        );
        return [...partnerIds, Number(newInterviewerId)];
      };
      const nextInterviewerIds = getNextInterviewerIds();

      // 5. Find groups containing the new interviewer and load their full membership.
      const newInterviewerDelegations = await InterviewDelegation.findAll({
        attributes: ["group_id"],
        where: { interviewer_id: Number(newInterviewerId) },
        transaction,
      });
      const candidateGroups = await InterviewGroup.findAll({
        where: {
          id: { [Op.in]: newInterviewerDelegations.map((d) => d.group_id) },
        },
        include: [{ model: InterviewDelegation, as: "interview_delegations" }],
        order: [
          ["createdAt", "ASC"],
          ["id", "ASC"],
        ],
        transaction,
      });
      // 6. Reuse a group with exactly the desired team, or create one if none matches.
      const existingGroup = candidateGroups.find((group) => {
        const memberIds = new Set(
          group.interview_delegations?.map((d) => d.interviewer_id),
        );
        return (
          memberIds.size === nextInterviewerIds.length &&
          nextInterviewerIds.every((id) => memberIds.has(id))
        );
      });
      const groupId =
        existingGroup?.id ??
        (
          await interviewGroupService.createInterviewGroup(
            { status: InterviewGroupStatusEnum.AVAILABILITY_PENDING },
            transaction,
          )
        ).id;

      // 7. Remove the old interviewer and move this applicant's partners to the destination group.
      await interviewDelegationsService.deleteInterviewDelegation(
        interviewedApplicantRecord.id,
        oldInterviewerId,
        transaction,
      );
      await InterviewDelegation.update(
        { group_id: groupId },
        {
          where: {
            interviewed_applicant_record_id: interviewedApplicantRecord.id,
            group_id: oldDelegation.group_id,
          },
          transaction,
        },
      );
      // 8. Assign the new interviewer, preserving the original dashboard column.
      const newDelegation = await interviewDelegationsService.createInterviewDelegation(
        {
          interviewedApplicantRecordId: interviewedApplicantRecord.id,
          interviewerId: newInterviewerId,
          groupId,
        },
        transaction,
      );
      await InterviewDelegation.update(
        { createdAt: oldDelegation.createdAt },
        {
          where: {
            interviewed_applicant_record_id: interviewedApplicantRecord.id,
            interviewer_id: Number(newInterviewerId),
          },
          transaction,
        },
      );

      // 9. Delete the original group only if no applicants still have delegations in it.
      const remaining = await InterviewDelegation.count({
        where: { group_id: oldDelegation.group_id },
        transaction,
      });
      if (remaining === 0) {
        await interviewGroupService.deleteInterviewGroupById(
          oldDelegation.group_id,
          transaction,
        );
      }

      if (
        interviewedApplicantRecord.status ===
        InterviewStatusEnum.CONFLICT_REPORTED
      ) {
        await interviewedApplicantRecord.update(
          { status: InterviewStatusEnum.NEEDS_REVIEW },
          { transaction },
        );
      }

      // 10. Commit all changes together and return the new delegation.
      await transaction.commit();
      return newDelegation;
    } catch (error: unknown) {
      // Sequelize rolls back at runtime via `finished`, which its types omit.
      if (!(transaction as Transaction & { finished?: string }).finished) {
        await transaction.rollback();
      }
      Logger.error(
        `Failed to reassign interviewer. Reason = ${getErrorMessage(error)}`,
      );
      throw error;
    }
  }

  async getUnmatchedApplicants(): Promise<
    InterviewUnmatchedApplicantsByPositionDTO[]
  > {
    try {
      const positions = await Position.findAll({
        attributes: ["title"],
        where: {
          "$applicant_records.interviewed_applicant_record.interview_delegations.interviewer_id$": {
            [Op.is]: null,
          },
        },
        include: [
          {
            model: ApplicantRecord,
            as: "applicant_records",
            attributes: ["id", "position"],
            required: true,
            include: [
              {
                model: Applicant,
                as: "applicant",
                attributes: ["id", "first_name", "last_name"],
                required: true,
              },
              {
                model: InterviewedApplicantRecord,
                as: "interviewed_applicant_record",
                attributes: ["id", "applicant_record_id"],
                required: true,
                include: [
                  {
                    model: InterviewDelegation,
                    as: "interview_delegations",
                    attributes: [],
                    required: false,
                  },
                ],
              },
            ],
          },
        ],
        order: [
          ["title", "ASC"],
          ["applicant_records", "applicant", "last_name", "ASC"],
          ["applicant_records", "applicant", "first_name", "ASC"],
          ["applicant_records", "id", "ASC"],
        ],
      });

      return positions.map(toInterviewUnmatchedApplicantsByPositionDTO);
    } catch (error: unknown) {
      Logger.error(
        `Failed to fetch unmatched applicants. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }

  async getInterviewInvitesCounts(
    filters?: InterviewInvitesFilters,
  ): Promise<InterviewInvitesCountsDTO> {
    const countStatus = (status: InterviewGroupStatus[]) =>
      InterviewGroup.count({
        where: buildInterviewInvitesWhere(status, filters),
        include: buildInterviewInvitePositionInclude(filters),
        distinct: true,
        col: "id",
      });
    const [ready, sent] = await Promise.all([
      countStatus(READY_INVITE_STATUSES),
      countStatus([InterviewGroupStatusEnum.INVITES_SENT]),
    ]);
    return { ready, sent };
  }

  async getInterviewInvites(
    pageNumber: number,
    resultsPerPage: number,
    status?: InterviewGroupStatus[],
    filters?: InterviewInvitesFilters,
  ): Promise<InterviewInviteDTO[]> {
    try {
      if (
        !Number.isInteger(pageNumber) ||
        pageNumber < 1 ||
        !Number.isInteger(resultsPerPage) ||
        resultsPerPage < 1 ||
        resultsPerPage > 100
      ) {
        throw new Error(
          "pageNumber must be a positive integer and resultsPerPage must be between 1 and 100",
        );
      }
      const groups = await InterviewGroup.findAll({
        attributes: ["id", "status", "scheduling_link", "createdAt"],
        where: buildInterviewInvitesWhere(status, filters),
        include: [
          ...buildInterviewInvitePositionInclude(filters),
          {
            model: InterviewDelegation,
            as: "team",
            attributes: [
              "interviewed_applicant_record_id",
              "interviewer_id",
              "group_id",
            ],
            required: false,
            include: [
              {
                model: User,
                as: "interviewer",
                attributes: [
                  "id",
                  "first_name",
                  "last_name",
                  "email",
                  "position",
                  "role",
                  "is_archived",
                ],
              },
              {
                model: InterviewedApplicantRecord,
                as: "record",
                attributes: ["id", "applicant_record_id"],
                include: [
                  {
                    model: ApplicantRecord,
                    as: "applicant_record",
                    attributes: ["id", "position"],
                    include: [
                      {
                        model: Applicant,
                        as: "applicant",
                        attributes: ["id", "first_name", "last_name"],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
        order: [
          ["createdAt", "ASC"],
          ["id", "ASC"],
        ],
        limit: resultsPerPage,
        offset: (pageNumber - 1) * resultsPerPage,
      });
      return groups.map(toInterviewInviteDTO);
    } catch (error: unknown) {
      Logger.error(
        `Failed to fetch interview invites. Reason = ${getErrorMessage(error)}`,
      );
      throw error;
    }
  }

  async uploadInterviewNotes(
    interviewedApplicantRecordId: string,
    upload: CreateFirebaseFileDTO,
  ): Promise<InterviewNotesDTO> {
    let transaction: Transaction | undefined;
    let uploadedStoragePath: string | undefined;
    let committed = false;

    try {
      if (
        upload.contentType !== INTERVIEW_NOTES_ACCEPTED_MIME_TYPE ||
        !upload.originalFileName
          .toLowerCase()
          .endsWith(INTERVIEW_NOTES_ACCEPTED_EXTENSION)
      ) {
        throw new Error("Only PDF files are accepted for interview notes.");
      }

      // Keep the previous notes linked until the replacement is ready. The row
      // lock also serializes concurrent uploads for the same applicant record.
      transaction = await sequelize.transaction();
      const record = await InterviewedApplicantRecord.findByPk(
        interviewedApplicantRecordId,
        { transaction, lock: transaction.LOCK.UPDATE },
      );
      if (!record) {
        throw new Error(
          `No interviewed applicant record with id ${interviewedApplicantRecordId} found.`,
        );
      }

      const previousNotesId = record.interview_notes_id;

      const fileRow = await FirebaseFile.create(
        {
          original_file_name: upload.originalFileName,
          uploaded_user_id: upload.uploadedUserId,
          size_bytes: upload.sizeBytes,
          storage_path: "",
        },
        { transaction },
      );
      const storagePath = `${INTERVIEW_NOTES_STORAGE_PREFIX}/${fileRow.id}`;
      await fileRow.update({ storage_path: storagePath }, { transaction });

      // Track the path before uploading in case storage writes the object
      // but the upload request fails before receiving its response.
      uploadedStoragePath = storagePath;
      await interviewNotesFileStorageService.createFile(
        storagePath,
        upload.localFilePath,
        upload.contentType,
      );
      const signedUrl = await firebaseFileService.getSignedUrl(storagePath);

      await interviewedApplicantRecordsService.updateInterviewedApplicantRecord(
        interviewedApplicantRecordId,
        { interviewNotesId: fileRow.id },
        transaction,
      );
      await transaction.commit();
      committed = true;

      if (previousNotesId) {
        try {
          // Delete the previous notes file from storage and the database.
          // If this fails, log the error but don't throw, since the new notes are already committed.
          await firebaseFileService.deleteFirebaseFileById(previousNotesId);
        } catch (cleanupError: unknown) {
          Logger.error(
            `Failed to delete previous interview notes file ${previousNotesId} for record ${interviewedApplicantRecordId}. Reason = ${getErrorMessage(
              cleanupError,
            )}`,
          );
        }
      }

      return toInterviewNotesDTO(fileRow, signedUrl);
    } catch (error: unknown) {
      // If not commited, roll back the transaction
      if (transaction && !committed) {
        try {
          await transaction.rollback();
        } catch (rollbackError: unknown) {
          Logger.error(
            `Failed to roll back interview notes upload. Reason = ${getErrorMessage(
              rollbackError,
            )}`,
          );
        }
      }

      // If not committed and a storage path was uploaded, attempt to clean up the uploaded file.
      if (uploadedStoragePath && !committed) {
        try {
          await interviewNotesFileStorageService.deleteFile(
            uploadedStoragePath,
          );
        } catch (cleanupError: unknown) {
          Logger.error(
            `Failed to clean up interview notes file ${uploadedStoragePath}. Reason = ${getErrorMessage(
              cleanupError,
            )}`,
          );
        }
      }
      Logger.error(
        `Failed to upload interview notes for record ${interviewedApplicantRecordId}. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }
}

export default InterviewCompositeService;
