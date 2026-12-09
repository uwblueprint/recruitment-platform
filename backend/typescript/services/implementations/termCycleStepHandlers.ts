import { Op, Transaction } from "sequelize";
import {
  buildInterviewAssignmentsEmail,
  buildReviewAssignmentsEmail,
  buildSelectionOpenEmail,
} from "../../emails";
import Applicant from "../../models/applicant.model";
import ApplicantRecord from "../../models/applicantRecord.model";
import InterviewDelegation from "../../models/interviewDelegation.model";
import InterviewedApplicantRecord from "../../models/interviewedApplicantRecord.model";
import Position from "../../models/position.model";
import PositionTermCycle from "../../models/positionTermCycle.model";
import ReviewedApplicantRecord from "../../models/reviewedApplicantRecord.model";
import User from "../../models/user.model";
import {
  AdvanceTermCycleInput,
  ApplicationStatusEnum,
  Email,
  TermCycleAction,
} from "../../types";
import { buildAppUrl } from "../../utilities/appUrlUtils";
import IEmailService from "../interfaces/emailService";
import IInterviewCompositeService from "../interfaces/IInterviewCompositeService";
import IReviewCompositeService from "../interfaces/IReviewCompositeService";

export type TermCycleStepContext = {
  input: AdvanceTermCycleInput;
  position: Position;
  /** The locked cycle row. Changes to it are saved with the new step. */
  cycle: PositionTermCycle;
  /** Every query a handler makes must use this. */
  transaction: Transaction;
};

/** Runs a step's side effects. Throwing leaves the position at its step. */
export type TermCycleStepHandler = (
  context: TermCycleStepContext,
) => Promise<void>;

export type TermCycleStepHandlers = Partial<
  Record<TermCycleAction, TermCycleStepHandler>
>;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// Shape alone isn't enough: "2026-02-31" matches but isn't a real day.
const isCalendarDate = (value: string): boolean => {
  if (!ISO_DATE.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

// "Start interviews" is the one step that needs extra input.
const readInterviewDates = ({
  interviewStart,
  interviewEnd,
}: AdvanceTermCycleInput): { start: string; end: string } => {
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
  return { start: interviewStart, end: interviewEnd };
};

type Dependencies = {
  emailService: IEmailService;
  reviewCompositeService: IReviewCompositeService;
  interviewCompositeService: IInterviewCompositeService;
};

/**
 * The side effects of each step, keyed by the action that finishes it. An
 * action with no entry only records the new step.
 */
export const buildTermCycleStepHandlers = ({
  emailService,
  reviewCompositeService,
  interviewCompositeService,
}: Dependencies): TermCycleStepHandlers => {
  // Sent before the step is committed, so any failure has to abort it.
  const sendAll = async (messages: Email[]): Promise<void> => {
    const { failed } = await emailService.sendBulkEmail(messages);
    if (failed.length > 0) {
      throw new Error(
        `Failed to email ${failed.map(({ to }) => to).join(", ")} (${
          failed.length
        } of ${
          messages.length
        }). The step was not advanced, so trying again emails everyone again.`,
      );
    }
  };

  const emailReviewers = async ({
    input: { term },
    position,
    transaction,
  }: TermCycleStepContext): Promise<void> => {
    const reviews = await ReviewedApplicantRecord.findAll({
      include: [
        { model: User, required: true, where: { is_archived: false } },
        {
          model: ApplicantRecord,
          required: true,
          where: { position: position.title },
          include: [{ model: Applicant, required: true, where: { term } }],
        },
      ],
      transaction,
    });

    const assignments = new Map<number, { reviewer: User; names: string[] }>();
    reviews.forEach(({ reviewer, applicant_record: record }) => {
      const assignment = assignments.get(reviewer.id) ?? {
        reviewer,
        names: [],
      };
      assignment.names.push(
        `${record.applicant.first_name} ${record.applicant.last_name}`,
      );
      assignments.set(reviewer.id, assignment);
    });

    const link = buildAppUrl("/");
    await sendAll(
      Array.from(assignments.values(), ({ reviewer, names }) => {
        const { subject, html } = buildReviewAssignmentsEmail({
          firstName: reviewer.first_name,
          position: position.title,
          term,
          applicants: names.sort(),
          link,
        });
        return { to: reviewer.email, subject, htmlBody: html };
      }),
    );
  };

  // delegateInterviewers works from these, and selecting an applicant doesn't
  // create one.
  const createInterviewRecords = async ({
    input: { term },
    position,
    transaction,
  }: TermCycleStepContext): Promise<void> => {
    const selected = await ApplicantRecord.findAll({
      where: {
        position: position.title,
        status: ApplicationStatusEnum.SELECTED,
      },
      include: [
        { model: Applicant, required: true, where: { term } },
        { model: InterviewedApplicantRecord },
      ],
      transaction,
    });
    await InterviewedApplicantRecord.bulkCreate(
      selected
        .filter((record) => !record.interviewed_applicant_record)
        .map((record) => ({ applicant_record_id: record.id })),
      { transaction },
    );
  };

  const emailInterviewers = async (
    { input: { term }, position, transaction }: TermCycleStepContext,
    dates: { start: string; end: string },
  ): Promise<void> => {
    // `record` is the short alias: the long one overflows Postgres's
    // identifier limit once the applicant is joined.
    const delegations = await InterviewDelegation.findAll({
      include: [
        { model: User, required: true, where: { is_archived: false } },
        {
          model: InterviewedApplicantRecord,
          as: "record",
          required: true,
          include: [
            {
              model: ApplicantRecord,
              required: true,
              where: {
                position: position.title,
                status: ApplicationStatusEnum.SELECTED,
              },
              include: [{ model: Applicant, required: true, where: { term } }],
            },
          ],
        },
      ],
      transaction,
    });

    const fullName = (person: { first_name: string; last_name: string }) =>
      `${person.first_name} ${person.last_name}`;
    const link = buildAppUrl("/");
    const interviewers = new Map(
      delegations.map((d) => [d.interviewer_id, d.interviewer]),
    );

    await sendAll(
      Array.from(interviewers.values(), (interviewer) => {
        const own = delegations.filter(
          (d) => d.interviewer_id === interviewer.id,
        );
        const groupIds = new Set(own.map((d) => d.group_id));
        const partners = delegations
          .filter(
            (d) =>
              groupIds.has(d.group_id) && d.interviewer_id !== interviewer.id,
          )
          .map((d) => fullName(d.interviewer));
        const candidates = own.map((d) =>
          // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
          fullName(d.record!.applicant_record.applicant),
        );

        const { subject, html } = buildInterviewAssignmentsEmail({
          firstName: interviewer.first_name,
          position: position.title,
          term,
          partners: Array.from(new Set(partners)).sort(),
          candidates: candidates.sort(),
          interviewStart: dates.start,
          interviewEnd: dates.end,
          link,
        });
        return { to: interviewer.email, subject, htmlBody: html };
      }),
    );
  };

  // Admins hold titles like "VP Engineering", so they are matched to the
  // position by department rather than by their own position's title.
  const emailAdmins = async (
    { input: { term }, position, transaction }: TermCycleStepContext,
    selection: "interview" | "offer",
    path: string,
  ): Promise<void> => {
    const titles = position.department
      ? (
          await Position.findAll({
            where: { department: position.department },
            transaction,
          })
        ).map((p) => p.title)
      : [position.title];
    const admins = await User.findAll({
      where: {
        role: "Admin",
        is_archived: false,
        position: { [Op.in]: titles },
      },
      transaction,
    });
    if (admins.length === 0) {
      throw new Error(
        `There are no Admins to notify for ${position.title}. ${
          position.department
            ? `Give an Admin a position in the ${position.department} department`
            : "Give the position a department that has an Admin"
        }, then try again.`,
      );
    }

    const link = buildAppUrl(path);
    await sendAll(
      admins.map((admin) => {
        const { subject, html } = buildSelectionOpenEmail({
          firstName: admin.first_name,
          position: position.title,
          term,
          selection,
          link,
        });
        return { to: admin.email, subject, htmlBody: html };
      }),
    );
  };

  return {
    "Start reviews": async (context) => {
      // TODO: pass the term once delegation accepts one (BE: Term-aware
      // delegation). Until then this also assigns other terms' applications
      // that never got a reviewer.
      await reviewCompositeService.delegateReviewers(
        [context.position.title],
        context.transaction,
      );
      await emailReviewers(context);
    },
    "Close reviews": (context) =>
      emailAdmins(context, "interview", "/admin/review"),
    "Start interviews": async (context) => {
      const dates = readInterviewDates(context.input);
      context.cycle.set({
        interview_start: dates.start,
        interview_end: dates.end,
      });
      await createInterviewRecords(context);
      // TODO: pass the term once delegation accepts one, as above.
      await interviewCompositeService.delegateInterviewers(
        [context.position.title],
        context.transaction,
      );
      await emailInterviewers(context, dates);
    },
    "Close interviews": (context) =>
      emailAdmins(context, "offer", "/admin/interview"),
  };
};
