import { v4 } from "uuid";
import type { Seeder } from "../umzug-seed";
import { ApplicationStatusEnum } from "../types/applicantRecord";
import { InterviewStatusEnum } from "../types/interviewedApplicantRecord";
import { generateApplicantSeedBundles } from "./factories/applicantSeedBundleFactory";
import {
  APPLICANT_BULK_INSERT_FIELD_TYPES,
  APPLICANT_RECORD_BULK_INSERT_FIELD_TYPES,
} from "./factories/dashboardSeedHelpers";

const SEED_EMAIL = "role-conflict-seed-applicant@example.com";

/**
 * Search for "Alex RoleConflict" on either dashboard. Both roles should show
 * the role-conflict flag. Reject either role and refresh: the flag should clear.
 * Requires the existing Developer and Designer positions.
 */
export const up: Seeder = async ({ context: sequelize }) => {
  const now = new Date();
  const [bundle] = generateApplicantSeedBundles("role-conflict-seed", 1);
  if (!bundle) {
    throw new Error("Role conflict seed requires one source application.");
  }

  const applicant = {
    ...bundle.applicant,
    first_name: "Alex",
    last_name: "RoleConflict",
    email: SEED_EMAIL,
    submitted_at: now,
    createdAt: now,
    updatedAt: now,
  };
  const applicantRecords = ["Developer", "Designer"].map((position, index) => ({
    ...bundle.firstChoiceApplicantRecord,
    id: v4(),
    position,
    choice: index + 1,
    role_specific_questions: [],
    status:
      index === 0
        ? ApplicationStatusEnum.SELECTED
        : ApplicationStatusEnum.INTERVIEWED,
    createdAt: now,
    updatedAt: now,
  }));
  const interviewRecords = applicantRecords.map((record) => ({
    id: v4(),
    applicant_record_id: record.id,
    status: InterviewStatusEnum.NEEDS_REVIEW,
    createdAt: now,
    updatedAt: now,
  }));

  await sequelize.transaction(async (transaction) => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkInsert(
      "applicants",
      [applicant],
      { transaction },
      APPLICANT_BULK_INSERT_FIELD_TYPES as never,
    );
    await queryInterface.bulkInsert(
      "applicant_records",
      applicantRecords,
      { transaction },
      APPLICANT_RECORD_BULK_INSERT_FIELD_TYPES as never,
    );
    await queryInterface.bulkInsert(
      "interviewed_applicant_records",
      interviewRecords,
      {
        transaction,
      },
    );
  });
};

export const down: Seeder = async ({ context: sequelize }) => {
  // Foreign-key cascades remove this applicant's applications and interviews.
  await sequelize
    .getQueryInterface()
    .bulkDelete("applicants", { email: SEED_EMAIL }, {});
};
