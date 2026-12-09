import {
  Op,
  Order,
  OrderItem,
  Transaction,
  WhereOptions,
  col,
  literal,
} from "sequelize";
import getApplicantsWithRoleConflict from "../../utilities/roleConflictUtils";
import Applicant from "../../models/applicant.model";
import ApplicantRecord from "../../models/applicantRecord.model";
import ReviewedApplicantRecord from "../../models/reviewedApplicantRecord.model";
import User from "../../models/user.model";
import {
  ApplicantRecordWithReviewersDTO,
  ApplicationStatusEnum,
  CreateReviewedApplicantRecordDTO,
  DashboardView,
  DashboardViewEnum,
  DashboardFilterOptionsDTO,
  DashboardFilters,
  ReviewDashboardCountsDTO,
  ReviewDashboardRowDTO,
  ReviewDashboardSidePanelDTO,
  ReviewDashboardSortBy,
  ReviewDashboardSortByEnum,
  ReviewedApplicantRecordDTO,
  ReviewedApplicantsDTO,
  ReviewStatusEnum,
  SkillCategoryEnum,
} from "../../types";
import {
  toApplicantRecordDTO,
  toReviewDashboardRowDTO,
  toReviewDashboardSidePanelDTO,
  toReviewedApplicantDTO,
  toReviewedApplicantRecordWithReviewerDTO,
} from "../../utilities/dtoUtils";
import {
  buildApplicantRecordWhere,
  buildDepartmentPositionInclude,
  buildApplicantWhere,
} from "../../utilities/dashboardFilterUtils";
import { getErrorMessage } from "../../utilities/errorUtils";
import { generateCSV } from "../../utilities/CSVUtils";
import {
  getReviewDashboardCSVFields,
  getReviewerSlotCount,
  ReviewDashboardCSVRow,
  toReviewDashboardCSVRow,
} from "../../utilities/reviewDashboardCSVUtils";
import logger from "../../utilities/logger";
import IReviewCompositeService from "../interfaces/IReviewCompositeService";
import ReviewedApplicantRecordService from "./reviewedApplicantRecordService";
import Position from "../../models/position.model";

const Logger = logger(__filename);

const reviewedApplicantRecordService = new ReviewedApplicantRecordService();

/**
 * Builds the ORDER BY clause shared by the review dashboard queries so the
 * paginated rows and the full applicant-record-id list walk the same order.
 *
 * Reviewers are a hasMany loaded via `separate: true`, so their names are
 * not in the main query and a plain ORDER BY can't reference them. Instead,
 * order by the Nth reviewer's "last first" name via a correlated subquery
 * (LIMIT 1 OFFSET idx mirrors how reviewers[idx] is picked in the DTO).
 * Sorting in SQL means it runs *before* LIMIT/OFFSET, so the right rows
 * land on each page — sorting the returned page in JS would only order
 * within a page, since the DB would already have chosen the page by id.
 * Records missing that reviewer yield a NULL from the subquery, which the
 * NULLS LAST direction keeps at the bottom; id is a stable tiebreak.
 *
 * NULLS LAST keeps records missing the sort value at the bottom of the
 * list regardless of direction. Postgres otherwise defaults to NULLS
 * FIRST on DESC, which would float those rows to the top.
 */
function buildReviewDashboardOrder(
  sortBy?: ReviewDashboardSortBy,
  sortAscending?: boolean,
): Order {
  const direction =
    sortAscending === false ? "DESC NULLS LAST" : "ASC NULLS LAST";

  const sortColumnMap: Record<
    Exclude<ReviewDashboardSortBy, "REVIEWER_1" | "REVIEWER_2">,
    OrderItem
  > = {
    FIRST_NAME: [col("applicant.first_name"), direction],
    LAST_NAME: [col("applicant.last_name"), direction],
    TIMES_APPLIED: [col("applicant.times_applied"), direction],
    CHOICE: ["choice", direction],
    TOTAL_SCORE: ["combined_review_score", direction],
    APPLICATION_STATUS: ["status", direction],
  };

  if (
    sortBy === ReviewDashboardSortByEnum.REVIEWER_1 ||
    sortBy === ReviewDashboardSortByEnum.REVIEWER_2
  ) {
    const idx = sortBy === ReviewDashboardSortByEnum.REVIEWER_1 ? 0 : 1;
    return [
      [
        literal(`(
          SELECT u."last_name" || ' ' || u."first_name"
          FROM "reviewed_applicant_records" AS r
          JOIN "users" AS u ON u."id" = r."reviewer_id"
          WHERE r."applicant_record_id" = "ApplicantRecord"."id"
          ORDER BY r."createdAt" ASC, r."reviewer_id" ASC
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

async function buildReviewDashboardViewWhere(
  view?: DashboardView,
): Promise<WhereOptions> {
  if (view === DashboardViewEnum.SHORTLISTED) {
    return { is_shortlisted_for_interview: true };
  }
  if (view === DashboardViewEnum.CONFLICTS) {
    const records = await ReviewedApplicantRecord.findAll({
      attributes: ["applicant_record_id"],
      where: { reviewer_has_conflict: true },
      raw: true,
    });
    return {
      id: {
        [Op.in]: [
          ...new Set(records.map((record) => record.applicant_record_id)),
        ],
      },
    };
  }
  return {};
}

class ReviewCompositeService implements IReviewCompositeService {
  /* eslint-disable class-methods-use-this */

  async getReviewedApplicantRecordsByApplicantRecordId(
    applicantRecordId: string,
  ): Promise<ApplicantRecordWithReviewersDTO> {
    try {
      const applicantRecord = await ApplicantRecord.findByPk(applicantRecordId);
      if (!applicantRecord) {
        throw new Error(
          `ApplicantRecord with id ${applicantRecordId} not found.`,
        );
      }

      const records = await ReviewedApplicantRecord.findAll({
        where: { applicant_record_id: applicantRecordId },
        include: [{ model: User, as: "reviewer" }],
      });

      return {
        applicantRecord: toApplicantRecordDTO(applicantRecord),
        reviewedApplicantRecords: records.map(
          toReviewedApplicantRecordWithReviewerDTO,
        ),
      };
    } catch (error: unknown) {
      Logger.error(
        `Failed to get reviewed applicant records by applicant record id. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }

  async getReviewedApplicantsByUserId(
    userId: string,
  ): Promise<ReviewedApplicantsDTO[]> {
    try {
      const reviewedApplicants = await ReviewedApplicantRecord.findAll({
        where: { reviewer_id: Number(userId) },
        include: [
          {
            model: ApplicantRecord,
            include: [
              {
                model: Applicant,
                attributes: ["id", "first_name", "last_name"],
              },
            ],
          },
        ],
        attributes: ["applicant_record_id", "status"],
      });
      return reviewedApplicants.map(toReviewedApplicantDTO);
    } catch (error: unknown) {
      Logger.error(
        `Failed to get reviewed applicants by user id. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }

  async getReviewDashboard(
    pageNumber: number,
    resultsPerPage: number,
    sortBy?: ReviewDashboardSortBy,
    sortAscending?: boolean,
    filters?: DashboardFilters,
    view?: DashboardView,
  ): Promise<ReviewDashboardRowDTO[]> {
    try {
      const perPage = Number.isFinite(Number(resultsPerPage))
        ? Number(resultsPerPage)
        : 1;
      const currentPage = Number.isFinite(Number(pageNumber))
        ? Number(pageNumber)
        : 1;
      const offsetRow = (currentPage - 1) * perPage;

      const order = buildReviewDashboardOrder(sortBy, sortAscending);

      // get applicant_record
      // JOIN applicant ON applicant_id
      // JOIN reviewed_applicant_record ON applicant_record_id
      // JOIN user ON reviewer_id
      //
      // separate: true runs the hasMany as a second query, so the main query is a
      // plain BelongsTo join — Sequelize won't wrap it in a subquery, which lets
      // ORDER BY reference the "applicant" table directly.
      const viewWhere = await buildReviewDashboardViewWhere(view);

      const applicantRecords = await ApplicantRecord.findAll({
        attributes: { exclude: ["createdAt", "updatedAt"] },
        where: { ...buildApplicantRecordWhere(filters), ...viewWhere },
        include: [
          ...buildDepartmentPositionInclude(filters),
          {
            attributes: { exclude: ["updatedAt"] },
            model: ReviewedApplicantRecord,
            separate: true,
            order: [
              ["createdAt", "ASC"],
              ["reviewer_id", "ASC"],
            ] as Order,
            include: [
              {
                attributes: { exclude: ["createdAt", "updatedAt"] },
                model: User,
              },
            ],
          },
          {
            attributes: { exclude: ["createdAt", "updatedAt"] },
            model: Applicant,
            where: buildApplicantWhere(filters),
          },
        ],
        order,
        limit: perPage,
        offset: offsetRow,
      });
      const conflictingApplicantIds = await getApplicantsWithRoleConflict(
        applicantRecords.map((record) => record.applicant_id),
      );
      return applicantRecords.map((record) =>
        toReviewDashboardRowDTO(
          record,
          conflictingApplicantIds.has(record.applicant_id),
        ),
      );
    } catch (error: unknown) {
      Logger.error(
        `Failed to get dashboard. Reason = ${getErrorMessage(error)}`,
      );
      throw error;
    }
  }

  async getReviewDashboardCSV(): Promise<string> {
    try {
      const applicantRecords = await ApplicantRecord.findAll({
        include: [
          {
            model: ReviewedApplicantRecord,
            separate: true,
            order: [
              ["createdAt", "ASC"],
              ["reviewer_id", "ASC"],
            ] as Order,
            include: [{ model: User }],
          },
          { model: Applicant, required: true },
        ],
        order: [
          [col("applicant.last_name"), "ASC"],
          [col("applicant.first_name"), "ASC"],
          ["id", "ASC"],
        ],
      });

      const reviewerSlots = getReviewerSlotCount(applicantRecords);
      return await generateCSV<ReviewDashboardCSVRow>({
        data: applicantRecords.map((record) =>
          toReviewDashboardCSVRow(record, reviewerSlots),
        ),
        fields: getReviewDashboardCSVFields(reviewerSlots),
        opts: { withBOM: true },
      });
    } catch (error: unknown) {
      Logger.error(
        `Failed to generate review dashboard CSV. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }

  async getReviewDashboardCounts(
    filters?: DashboardFilters,
  ): Promise<ReviewDashboardCountsDTO> {
    const countView = async (view: DashboardView) =>
      ApplicantRecord.count({
        where: {
          ...buildApplicantRecordWhere(filters),
          ...(await buildReviewDashboardViewWhere(view)),
        },
        include: [
          ...buildDepartmentPositionInclude(filters),
          {
            model: Applicant,
            attributes: [],
            required: true,
            where: buildApplicantWhere(filters),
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

  async getReviewDashboardApplicantRecordIds(
    sortBy?: ReviewDashboardSortBy,
    sortAscending?: boolean,
    filters?: DashboardFilters,
  ): Promise<string[]> {
    try {
      // NOTE: the where clauses must stay identical to getReviewDashboard so
      //       side panel navigation walks exactly the rows the table shows.
      const applicantRecords = await ApplicantRecord.findAll({
        attributes: ["id"],
        where: buildApplicantRecordWhere(filters),
        include: [
          ...buildDepartmentPositionInclude(filters),
          {
            // Joined with no attributes so the ORDER BY can reference
            // applicant columns without fetching them.
            attributes: [],
            model: Applicant,
            where: buildApplicantWhere(filters),
          },
        ],
        order: buildReviewDashboardOrder(sortBy, sortAscending),
      });
      return applicantRecords.map((applicantRecord) => applicantRecord.id);
    } catch (error: unknown) {
      Logger.error(
        `Failed to get review dashboard applicant record ids. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }

  async getReviewDashboardSidePanel(
    applicantRecordId: string,
  ): Promise<ReviewDashboardSidePanelDTO> {
    try {
      const applicantRecord = await ApplicantRecord.findByPk(
        applicantRecordId,
        {
          include: [
            {
              model: Applicant,
              attributes: { exclude: ["createdAt", "updatedAt"] },
            },
          ],
        },
      );
      if (!applicantRecord) {
        throw new Error(
          `ApplicantRecord with ID ${applicantRecordId} not found`,
        );
      }
      const reviewedApplicantRecords = await ReviewedApplicantRecord.findAll({
        where: { applicant_record_id: applicantRecordId },
        include: [
          {
            model: User,
            attributes: { exclude: ["createdAt", "updatedAt"] },
          },
        ],
        attributes: ["applicant_record_id", "reviewer_id", "status", "review"],
      });

      const conflictingApplicantIds = await getApplicantsWithRoleConflict([
        applicantRecord.applicant_id,
      ]);

      return toReviewDashboardSidePanelDTO(
        applicantRecord,
        reviewedApplicantRecords,
        conflictingApplicantIds.has(applicantRecord.applicant_id),
      );
    } catch (error: unknown) {
      Logger.error(
        `Failed to get review dashboard side panel for applicant record ${applicantRecordId}. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }

  async getDashboardFilterOptions(
    department?: string,
  ): Promise<DashboardFilterOptionsDTO> {
    try {
      const positionRecords = await Position.findAll({
        where: {
          is_archived: false,
          ...(department ? { department } : {}),
        },
      });

      const positions = positionRecords.map((p) => ({
        value: p.title,
        label: p.title,
      }));

      const applicationStatuses = Object.values(ApplicationStatusEnum).map(
        (status) => ({
          value: status,
          label: status
            .replace(/_/g, " ")
            .toLowerCase()
            .replace(/\b\w/g, (c) => c.toUpperCase()),
        }),
      );

      const skillCategories = Object.values(SkillCategoryEnum).map(
        (category) => ({
          value: category,
          label: category.charAt(0) + category.slice(1).toLowerCase(),
        }),
      );

      const scoreRanges = [
        { value: "gt_25", label: "> 25" },
        { value: "20_25", label: "20 - 25" },
        { value: "15_20", label: "15 - 20" },
        { value: "lt_15", label: "< 15" },
      ];

      const years = [
        { value: "1A", label: "1A" },
        { value: "1B", label: "1B" },
        { value: "2A", label: "2A" },
        { value: "2B", label: "2B" },
        { value: "3A", label: "3A" },
        { value: "3B", label: "3B" },
        { value: "4A", label: "4A" },
        { value: "4B", label: "4B" },
        { value: "5A", label: "5A" },
        { value: "5B", label: "5B" },
        { value: "Graduate student", label: "Graduate student" },
      ];

      const bookmarked = [{ value: "true", label: "Bookmarked" }];

      return {
        positions,
        applicationStatuses,
        skillCategories,
        scoreRanges,
        years,
        bookmarked,
      };
    } catch (error: unknown) {
      Logger.error(
        `Failed to get dashboard filter options. Reason = ${getErrorMessage(
          error,
        )}`,
      );
      throw error;
    }
  }

  async delegateReviewers(
    positions: string[],
    transaction?: Transaction,
  ): Promise<ReviewedApplicantRecordDTO[]> {
    // NOTE: We do not have to concern ourselves with locality. That is, each user can be
    //       assigned to the same partner every time.

    const delegations = Array<CreateReviewedApplicantRecordDTO>();
    // maps (applicant_record_id) => pair of user_ids assigned to it

    // STEP 1:
    //   Populate the FSM
    //   NOTE: need to add a sentinel value at the end of the list if the number of user is odd.
    //         The last 'real' user will bear the burden of solo reviewing.

    // Get users and group by position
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

    // Build FSM
    // maps (position title) => (current index of list, list of users with position_title)
    const FSM = new Map<string, [number, (number | undefined)[]]>(
      positions.map((title) => [title, [0, groups.get(title) ?? []]]),
    );

    // Validate FSM for correctness
    Array.from(FSM.entries()).forEach(([title, [, userIds]]) => {
      if (userIds.length === 0) {
        // no users with this position
        throw new Error(`Invalid amount of users with position ${title}.`);
      }
      if (userIds.length % 2 !== 0) {
        // sentinel value of undefined at the end
        userIds.push(undefined);
      }
    });

    // STEP 2:
    //   Round robin with the FSM
    /*
    for (auto& a : applicant_records) {
      pair<int,vector<string>>& position_entry = FSM[a.position];

      // get first user
      string id1 = position_entry.second[position_entry.first];
      position_entry.first++;
      position_entry.first %= position_entry.second.size();

      // get second user
      string id2 = position_entry.second[position_entry.first];
      position_entry.first++;
      position_entry.first %= position_entry.second.size();

      delegations[a.id] = make_pair(id1, id2);
    }
     */
    const positionRecords = await ApplicantRecord.findAll({
      attributes: { exclude: ["createdAt", "updatedAt"] },
      where: { position: { [Op.in]: positions } },
      include: [
        { model: ReviewedApplicantRecord, attributes: ["reviewer_id"] },
      ],
      order: [["id", "ASC"]],
      transaction,
    });
    // Assigning an already reviewed application again can repeat a reviewer,
    // which violates the primary key and fails the whole delegation. Archived
    // reviewers count too: without a term filter, ignoring them would reopen
    // past terms' finished applications.
    const applicantRecords = positionRecords.filter(
      (record) => !record.reviewed_applicant_records?.length,
    );
    applicantRecords.forEach((record) => {
      /* eslint-disable @typescript-eslint/no-non-null-assertion */
      const [count, userIds] = FSM.get(record.position)!;
      let newCount = count;
      const assignedReviewer1 = FSM.get(record.position)![1][newCount];
      newCount += 1;
      newCount %= FSM.get(record.position)![1].length;
      const assignedReviewer2 = FSM.get(record.position)![1][newCount];
      newCount += 1;
      newCount %= FSM.get(record.position)![1].length;
      FSM.set(record.position, [newCount, userIds]);

      if (assignedReviewer1 !== undefined) {
        delegations.push({
          applicantRecordId: record.id,
          reviewerId: assignedReviewer1.toString(),
          status: ReviewStatusEnum.TODO,
        });
      }

      if (assignedReviewer2 !== undefined) {
        delegations.push({
          applicantRecordId: record.id,
          reviewerId: assignedReviewer2.toString(),
          status: ReviewStatusEnum.TODO,
        });
      }
    });

    // STEP 3:
    //   Batch the delegations into ReviewedApplicantRecords
    //   NOTE: do not add the sentinel value we inserted earlier.
    return reviewedApplicantRecordService.bulkCreateReviewedApplicantRecord(
      delegations,
      transaction,
    );
  }
}

export default ReviewCompositeService;
