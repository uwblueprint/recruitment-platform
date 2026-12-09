import { Op, Transaction } from "sequelize";
import { sequelize } from "../../models";
import Applicant from "../../models/applicant.model";
import ApplicantRecord from "../../models/applicantRecord.model";
import InterviewDelegation from "../../models/interviewDelegation.model";
import InterviewGroup from "../../models/interviewGroup.model";
import InterviewedApplicantRecord from "../../models/interviewedApplicantRecord.model";
import Position from "../../models/position.model";
import PositionTermCycle from "../../models/positionTermCycle.model";
import ReviewedApplicantRecord from "../../models/reviewedApplicantRecord.model";
import {
  AdvanceTermCycleInput,
  ApplicationStatusEnum,
  compareTermsNewestFirst,
  TERM_CYCLE_LAST_STEP,
  TERM_CYCLE_STEPS,
  TermCycleDTO,
} from "../../types";
import { getErrorMessage } from "../../utilities/errorUtils";
import logger from "../../utilities/logger";
import ITermSettingsService from "../interfaces/ITermSettingsService";

const Logger = logger(__filename);

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// Shape alone isn't enough: "2026-02-31" matches but isn't a real day.
const isCalendarDate = (value: string): boolean => {
  if (!ISO_DATE.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

// "Start interviews" is the one step that needs extra input (the date range).
const START_INTERVIEWS_STEP = 4;

class TermSettingsService implements ITermSettingsService {
  /* eslint-disable class-methods-use-this */

  async getTerms(): Promise<string[]> {
    try {
      const [applicantTerms, cycleTerms] = await Promise.all([
        Applicant.findAll({
          attributes: ["term"],
          group: ["term"],
          raw: true,
        }),
        PositionTermCycle.findAll({
          attributes: ["term"],
          group: ["term"],
          raw: true,
        }),
      ]);
      const terms = new Set<string>();
      [...applicantTerms, ...cycleTerms].forEach((row) => {
        terms.add(((row as unknown) as { term: string }).term);
      });
      return Array.from(terms).sort(compareTermsNewestFirst);
    } catch (error: unknown) {
      Logger.error(`Failed to get terms. Reason = ${getErrorMessage(error)}`);
      throw error;
    }
  }

  async getTermCycles(term: string): Promise<TermCycleDTO[]> {
    try {
      const [positions, cycles] = await Promise.all([
        Position.findAll({
          where: { is_archived: false },
          order: [["title", "ASC"]],
        }),
        PositionTermCycle.findAll({ where: { term } }),
      ]);
      const cycleByPosition = new Map(cycles.map((c) => [c.position, c]));
      return await Promise.all(
        positions.map((p) =>
          this.toDTO(term, p.title, p.department, cycleByPosition.get(p.title)),
        ),
      );
    } catch (error: unknown) {
      Logger.error(
        `Failed to get term cycles. Reason = ${getErrorMessage(error)}`,
      );
      throw error;
    }
  }

  async advanceTermCycle(input: AdvanceTermCycleInput): Promise<TermCycleDTO> {
    const { term, position, expectedStep } = input;
    let transaction: Transaction | undefined;
    try {
      const pos = await Position.findByPk(position);
      if (!pos) {
        throw new Error(`Position ${position} does not exist.`);
      }
      if (pos.is_archived) {
        throw new Error(`Position ${position} is archived.`);
      }

      transaction = await sequelize.transaction();
      // Only advance terms that still have data. Otherwise a stale tab could
      // bring a cleaned-up term back by creating a new cycle row for it.
      const [applicants, cycles] = await Promise.all([
        Applicant.count({ where: { term }, transaction }),
        PositionTermCycle.count({ where: { term }, transaction }),
      ]);
      if (applicants === 0 && cycles === 0) {
        throw new Error(`There is no recruitment data for ${term}.`);
      }
      // Make sure a row exists, then lock it. A double-click or a second
      // SuperAdmin queues behind this transaction and then fails the
      // expectedStep check below instead of repeating the side effect.
      await PositionTermCycle.findOrCreate({
        where: { term, position },
        defaults: { term, position, step: 0 },
        transaction,
      });
      const cycle = await PositionTermCycle.findOne({
        where: { term, position },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      if (!cycle) {
        throw new Error("Failed to load term cycle.");
      }

      if (cycle.step !== expectedStep) {
        throw new Error(
          `${position} is no longer at step ${expectedStep} (now at step ${cycle.step}). Refresh and try again.`,
        );
      }
      if (cycle.step >= TERM_CYCLE_LAST_STEP) {
        throw new Error(`${position} has no further steps for ${term}.`);
      }

      if (cycle.step === START_INTERVIEWS_STEP) {
        const { interviewStart, interviewEnd } = input;
        if (
          !interviewStart ||
          !interviewEnd ||
          !isCalendarDate(interviewStart) ||
          !isCalendarDate(interviewEnd) ||
          interviewEnd < interviewStart
        ) {
          throw new Error(
            "Starting interviews requires a valid interview start and end date.",
          );
        }
        cycle.interview_start = interviewStart;
        cycle.interview_end = interviewEnd;
      }

      // TODO: this only moves the state. The per-step side effects (importing
      // applications, delegating reviewers/interviewers, emails) belong to the
      // reviews and interviews stage-action tickets and must run inside this
      // transaction, before the step is bumped.

      cycle.step += 1;
      await cycle.save({ transaction });
      await transaction.commit();
      return await this.toDTO(term, position, pos.department, cycle);
    } catch (error: unknown) {
      if (transaction) {
        await transaction.rollback().catch(() => undefined);
      }
      Logger.error(
        `Failed to advance term cycle. Reason = ${getErrorMessage(error)}`,
      );
      throw error;
    }
  }

  async cleanupTerm(term: string, confirmation: string): Promise<number> {
    if (confirmation !== term) {
      throw new Error("Confirmation does not match the term.");
    }
    const transaction = await sequelize.transaction();
    try {
      const applicants = await Applicant.findAll({
        attributes: ["id"],
        where: { term },
        transaction,
      });
      const applicantIds = applicants.map((a) => a.id);

      // Interview groups are not owned by an applicant, so collect the ones
      // used by this term before the delegations cascade away.
      const records = await ApplicantRecord.findAll({
        attributes: ["id"],
        where: { applicant_id: { [Op.in]: applicantIds } },
        transaction,
      });
      const interviewed = await InterviewedApplicantRecord.findAll({
        attributes: ["id"],
        where: { applicant_record_id: { [Op.in]: records.map((r) => r.id) } },
        transaction,
      });
      const delegations = await InterviewDelegation.findAll({
        attributes: ["group_id"],
        where: {
          interviewed_applicant_record_id: {
            [Op.in]: interviewed.map((i) => i.id),
          },
        },
        transaction,
      });
      const groupIds = Array.from(new Set(delegations.map((d) => d.group_id)));

      // applicants -> applicant_records -> reviewed/interviewed records,
      // admin comments and interview delegations all cascade.
      const deleted = await Applicant.destroy({
        where: { id: { [Op.in]: applicantIds } },
        transaction,
      });
      // A group can also hold another term's applicants, and deleting it would
      // cascade to their delegations. Only remove the ones now empty.
      const stillUsed = await InterviewDelegation.findAll({
        attributes: ["group_id"],
        where: { group_id: { [Op.in]: groupIds } },
        transaction,
      });
      const usedGroupIds = new Set(stillUsed.map((d) => d.group_id));
      await InterviewGroup.destroy({
        where: {
          id: { [Op.in]: groupIds.filter((id) => !usedGroupIds.has(id)) },
        },
        transaction,
      });
      await PositionTermCycle.destroy({ where: { term }, transaction });

      await transaction.commit();
      Logger.info(`Cleaned up term ${term}: deleted ${deleted} applicants.`);
      return deleted;
    } catch (error: unknown) {
      await transaction.rollback().catch(() => undefined);
      Logger.error(
        `Failed to clean up term ${term}. Reason = ${getErrorMessage(error)}`,
      );
      throw error;
    }
  }

  private async toDTO(
    term: string,
    position: string,
    department: string | null | undefined,
    cycle?: PositionTermCycle,
  ): Promise<TermCycleDTO> {
    const step = cycle?.step ?? 0;
    const meta = TERM_CYCLE_STEPS[step];

    const records = await ApplicantRecord.findAll({
      attributes: ["id", "status"],
      where: { position },
      include: [
        {
          model: Applicant,
          attributes: [],
          where: { term },
          required: true,
        },
      ],
    });
    const recordIds = records.map((r) => r.id);

    const [reviewers, interviewed] = await Promise.all([
      ReviewedApplicantRecord.findAll({
        attributes: ["reviewer_id"],
        where: { applicant_record_id: { [Op.in]: recordIds } },
        group: ["reviewer_id"],
        raw: true,
      }),
      InterviewedApplicantRecord.findAll({
        attributes: ["id"],
        where: { applicant_record_id: { [Op.in]: recordIds } },
      }),
    ]);
    const interviewers = await InterviewDelegation.findAll({
      attributes: ["interviewer_id"],
      where: {
        interviewed_applicant_record_id: {
          [Op.in]: interviewed.map((i) => i.id),
        },
      },
      group: ["interviewer_id"],
      raw: true,
    });

    return {
      term,
      position,
      department: department ?? null,
      step,
      stage: meta.stage,
      stepTitle: meta.title,
      nextAction: meta.action,
      interviewStart: cycle?.interview_start ?? null,
      interviewEnd: cycle?.interview_end ?? null,
      applicationCount: records.length,
      reviewerCount: reviewers.length,
      selectedCount: records.filter(
        (r) => r.status === ApplicationStatusEnum.SELECTED,
      ).length,
      interviewerCount: interviewers.length,
    };
  }
}

export default TermSettingsService;
