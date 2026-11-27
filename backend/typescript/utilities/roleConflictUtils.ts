import { col, fn, Op, Transaction, where } from "sequelize";
import ApplicantRecord from "../models/applicantRecord.model";
import InterviewedApplicantRecord from "../models/interviewedApplicantRecord.model";
import { ApplicationStatusEnum } from "../types/applicantRecord";

/**
 * Look up all sibling applications, independent of dashboard filters/pagination.
 * An interview record preserves qualification after a non-rejected status change.
 * Count each application once, even when it also qualifies by status.
 */
export default async function getApplicantsWithRoleConflict(
  applicantIds: string[],
  transaction?: Transaction,
): Promise<Set<string>> {
  const ids = [...new Set(applicantIds)];
  if (ids.length === 0) return new Set();

  const records = await ApplicantRecord.findAll({
    attributes: ["applicant_id"],
    where: {
      applicant_id: { [Op.in]: ids },
      status: { [Op.ne]: ApplicationStatusEnum.REJECTED },
      [Op.or]: [
        {
          status: {
            [Op.in]: [
              ApplicationStatusEnum.SELECTED,
              ApplicationStatusEnum.INTERVIEWED,
            ],
          },
        },
        { "$interviewed_applicant_record.id$": { [Op.ne]: null } },
      ],
    },
    include: [
      {
        model: InterviewedApplicantRecord,
        as: "interviewed_applicant_record",
        attributes: [],
        required: false,
      },
    ],
    group: ["ApplicantRecord.applicant_id"],
    having: where(fn("COUNT", fn("DISTINCT", col("ApplicantRecord.id"))), {
      [Op.gte]: 2,
    }),
    raw: true,
    transaction,
  });

  return new Set(records.map((record) => record.applicant_id));
}
