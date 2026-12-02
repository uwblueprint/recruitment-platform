import {
  AcademicOrCoop,
  AdminCommentDTO,
  ApplicantDTO,
  ApplicantRecordDTO,
  ApplicationDTO,
  FirebaseFileDTO,
  InterviewDelegationDTO,
  InterviewGroupDTO,
  InterviewInviteDTO,
  InterviewUnmatchedApplicantsByPositionDTO,
  InterviewNotesDTO,
  InterviewedApplicantRecordDTO,
  InterviewedApplicantsDTO,
  InterviewDashboardRowDTO,
  InterviewDashboardSidePanelDTO,
  Review,
  ReviewDashboardRowDTO,
  ReviewDashboardSidePanelDTO,
  ReviewedApplicantRecordDTO,
  ReviewedApplicantRecordWithReviewerDTO,
  ReviewedApplicantsDTO,
  ReviewStatus,
  SkillCategory,
  UserDTO,
  ProjectDTO,
  UserTermRecordDTO,
  PositionDTO,
  DepartmentDTO,
} from "../types";
import AdminComment from "../models/adminComment.model";
import Applicant from "../models/applicant.model";
import ApplicantRecord from "../models/applicantRecord.model";
import FirebaseFile from "../models/firebaseFile.model";
import InterviewDelegation from "../models/interviewDelegation.model";
import InterviewGroup from "../models/interviewGroup.model";
import InterviewedApplicantRecord from "../models/interviewedApplicantRecord.model";
import ReviewedApplicantRecord from "../models/reviewedApplicantRecord.model";
import User from "../models/user.model";
import Project from "../models/project.model";
import UserTermRecord from "../models/userTermRecord.model";
import Position from "../models/position.model";
import {
  MembersDashboardRowDTO,
  MembersDashboardSidePanelDTO,
} from "../types/membersDashboard";
import { TeamsDashboardTeamDTO } from "../types/teamsDashboard";
import Department from "../models/department.model";

export function toUserDTO(model: User): UserDTO {
  return {
    id: String(model.id),
    firstName: model.first_name,
    lastName: model.last_name,
    email: model.email,
    position: model.position,
    role: model.role,
    isArchived: model.is_archived,
  };
}

function toShortAnswerQuestions(
  raw: { question: string; response?: string; answer?: string }[] | undefined,
): { question: string; answer: string }[] {
  return (raw ?? []).map(({ question, response, answer }) => ({
    question,
    answer: answer ?? response ?? "",
  }));
}

export function toApplicantRecordDTO(
  model: ApplicantRecord,
): ApplicantRecordDTO {
  return {
    id: model.id,
    applicantId: model.applicant_id,
    position: model.position,
    roleSpecificQuestions: toShortAnswerQuestions(
      model.role_specific_questions,
    ),
    choice: model.choice,
    status: model.status,
    skillCategory: model.skill_category,
    combinedReviewScore: model.combined_review_score,
    isApplicantFlagged: model.is_applicant_flagged,
    isShortlistedForInterview: model.is_shortlisted_for_interview,
  };
}

export function toApplicantDTO(model: Applicant): ApplicantDTO {
  return {
    id: model.id,
    firstName: model.first_name,
    lastName: model.last_name,
    email: model.email,
    academicOrCoop: model.academic_or_coop as AcademicOrCoop,
    academicYear: model.academic_year,
    heardFrom: model.heard_from,
    locationPreference: model.location_preference,
    program: model.program,
    pronouns: model.pronouns,
    resumeUrl: model.resume_url,
    timesApplied: model.times_applied,
    shortAnswerQuestions: toShortAnswerQuestions(model.short_answer_questions),
    term: model.term,
    submittedAt: model.submitted_at,
  };
}

export function toInterviewGroupDTO(model: InterviewGroup): InterviewGroupDTO {
  return {
    id: model.id,
    schedulingLink: model.scheduling_link,
    status: model.status,
  };
}

export function toInterviewedApplicantRecordDTO(
  model: InterviewedApplicantRecord,
): InterviewedApplicantRecordDTO {
  return {
    id: model.id,
    applicantRecordId: model.applicant_record_id,
    score: model.score,
    interviewJson: model.interview_json,
    status: model.status,
    interviewNotesId: model.interview_notes_id,
    interviewDate: model.interview_date,
  };
}

export function toInterviewDelegationDTO(
  model: InterviewDelegation,
): InterviewDelegationDTO {
  return {
    interviewedApplicantRecordId: model.interviewed_applicant_record_id,
    interviewerId: String(model.interviewer_id),
    groupId: model.group_id,
    interviewHasConflict: model.interview_has_conflict,
  };
}

export function toAdminCommentDTO(model: AdminComment): AdminCommentDTO {
  return {
    id: model.id,
    userId: model.user_id,
    applicantRecordId: model.applicant_record_id,
    comment: model.comment,
    createdAt: model.createdAt.toISOString(),
    updatedAt: model.updatedAt.toISOString(),
  };
}

export function toReviewedApplicantRecordDTO(
  model: ReviewedApplicantRecord,
): ReviewedApplicantRecordDTO {
  return {
    applicantRecordId: model.applicant_record_id,
    reviewerId: String(model.reviewer_id),
    review: model.review as Review,
    status: model.status,
    score: model.score,
    reviewerHasConflict: model.reviewer_has_conflict,
  };
}

export function toReviewedApplicantRecordWithReviewerDTO(
  model: ReviewedApplicantRecord,
): ReviewedApplicantRecordWithReviewerDTO {
  if (!model.reviewer) {
    throw new Error(
      `ReviewedApplicantRecord (applicant_record_id=${model.applicant_record_id}, reviewer_id=${model.reviewer_id}) is missing its reviewer association.`,
    );
  }
  return {
    reviewer: toUserDTO(model.reviewer),
    reviewedApplicantRecord: toReviewedApplicantRecordDTO(model),
  };
}

export function toApplicationDTO(
  applicant: ApplicantDTO,
  applicantRecord: ApplicantRecordDTO,
): ApplicationDTO {
  return {
    id: applicant.id,
    academicOrCoop: applicant.academicOrCoop,
    academicYear: applicant.academicYear,
    email: applicant.email,
    firstName: applicant.firstName,
    lastName: applicant.lastName,
    heardFrom: applicant.heardFrom,
    locationPreference: applicant.locationPreference,
    program: applicant.program,
    timesApplied: applicant.timesApplied.toString(),
    pronouns: applicant.pronouns,
    pronounsSpecified: applicant.pronouns,
    resumeUrl: applicant.resumeUrl,
    roleSpecificQuestions: applicantRecord.roleSpecificQuestions,
    shortAnswerQuestions: applicant.shortAnswerQuestions,
    status: applicantRecord.status,
    term: applicant.term,
    submittedAt: applicant.submittedAt,
  };
}

export function toReviewedApplicantDTO(
  model: ReviewedApplicantRecord,
): ReviewedApplicantsDTO {
  return {
    applicantRecordId: model.applicant_record_id,
    reviewStatus: model.status,
    applicantFirstName: model.applicant_record.applicant.first_name,
    applicantLastName: model.applicant_record.applicant.last_name,
  };
}

export function toReviewDashboardSidePanelDTO(
  applicantRecord: ApplicantRecord,
  reviewedApplicantRecords: ReviewedApplicantRecord[],
  hasRoleConflict: boolean,
): ReviewDashboardSidePanelDTO {
  const reviewDetails = reviewedApplicantRecords?.map(
    (reviewedApplicantRecord) => ({
      reviewer: toUserDTO(reviewedApplicantRecord.reviewer),
      review: reviewedApplicantRecord.review as Review,
      reviewStatus: reviewedApplicantRecord.status as ReviewStatus,
    }),
  );

  return {
    firstName: applicantRecord.applicant.first_name,
    lastName: applicantRecord.applicant.last_name,
    position: applicantRecord.position,
    program: applicantRecord.applicant.program,
    academicYear: applicantRecord.applicant.academic_year,
    resumeUrl: applicantRecord.applicant.resume_url,
    applicationStatus: applicantRecord.status,
    skillCategory: applicantRecord.skill_category as SkillCategory,
    reviewDetails,
    shortlistedForInterview: applicantRecord.is_shortlisted_for_interview,
    isApplicantFlagged: applicantRecord.is_applicant_flagged,
    hasRoleConflict,
  };
}

export function toReviewDashboardRowDTO(
  applicantRecord: ApplicantRecord,
  hasRoleConflict: boolean,
): ReviewDashboardRowDTO {
  return {
    applicantRecordId: applicantRecord.id,
    firstName: applicantRecord.applicant.first_name,
    lastName: applicantRecord.applicant.last_name,
    position: applicantRecord.position,
    timesApplied: applicantRecord.applicant.times_applied.toString(),
    applicationStatus: applicantRecord.status,
    choice: applicantRecord.choice,
    reviewers: (applicantRecord.reviewed_applicant_records ?? []).map(
      (reviewedApplicantRecord) => ({
        userInfo: toUserDTO(reviewedApplicantRecord.reviewer),
        reviewerHasConflict: reviewedApplicantRecord.reviewer_has_conflict,
      }),
    ),
    totalScore: applicantRecord.combined_review_score ?? null,
    isApplicantFlagged: applicantRecord.is_applicant_flagged,
    hasRoleConflict,
  };
}

export function toInterviewDashboardRowDTO(
  applicantRecord: ApplicantRecord,
  hasRoleConflict: boolean,
): InterviewDashboardRowDTO {
  const interviewedApplicantRecord =
    applicantRecord.interviewed_applicant_record;

  return {
    applicantRecordId: applicantRecord.id,
    firstName: applicantRecord.applicant.first_name,
    lastName: applicantRecord.applicant.last_name,
    position: applicantRecord.position,
    applicationStatus: applicantRecord.status,
    isApplicantFlagged: applicantRecord.is_applicant_flagged,
    hasRoleConflict,
    interviewers: (interviewedApplicantRecord?.interview_delegations ?? []).map(
      (interviewDelegation) => ({
        userInfo: toUserDTO(interviewDelegation.interviewer),
        interviewHasConflict:
          interviewDelegation.interview_has_conflict ?? null,
      }),
    ),
    interviewScore: interviewedApplicantRecord?.score ?? null,
  };
}

export function toInterviewDashboardSidePanelDTO(
  applicantRecord: ApplicantRecord,
  hasRoleConflict: boolean,
): InterviewDashboardSidePanelDTO {
  const interviewedApplicantRecord =
    applicantRecord.interviewed_applicant_record;

  return {
    firstName: applicantRecord.applicant.first_name,
    lastName: applicantRecord.applicant.last_name,
    term: applicantRecord.applicant.term,
    program: applicantRecord.applicant.program,
    position: applicantRecord.position,
    resumeUrl: applicantRecord.applicant.resume_url,
    applicationStatus: applicantRecord.status,
    skillCategory: (applicantRecord.skill_category as SkillCategory) ?? null,
    isApplicantFlagged: applicantRecord.is_applicant_flagged,
    hasRoleConflict,
    isShortlistedForOffer: applicantRecord.is_shortlisted_for_offer,
    interviewers: (
      interviewedApplicantRecord?.interview_delegations ?? []
    ).map((interviewDelegation) => toUserDTO(interviewDelegation.interviewer)),
    interview: interviewedApplicantRecord?.interview_json ?? null,
    interviewStatus: interviewedApplicantRecord?.status ?? null,
    interviewScore: interviewedApplicantRecord?.score ?? null,
    interviewedApplicantRecordId: interviewedApplicantRecord?.id ?? null,
    interviewDate: interviewedApplicantRecord?.interview_date ?? null,
  };
}

export function toInterviewedApplicantDTO(
  model: InterviewedApplicantRecord,
): InterviewedApplicantsDTO {
  return {
    applicantRecordId: model.applicant_record_id,
    interviewStatus: model.status,
    applicantFirstName: model.applicant_record.applicant.first_name,
    applicantLastName: model.applicant_record.applicant.last_name,
  };
}

export function toFirebaseFileDTO(model: FirebaseFile): FirebaseFileDTO {
  return {
    id: model.id,
    storagePath: model.storage_path,
    originalFileName: model.original_file_name,
    uploadedUserId: model.uploaded_user_id,
    sizeBytes: Number(model.size_bytes), // BIGINT comes back as string from pg driver
  };
}

export function toInterviewNotesDTO(
  model: FirebaseFile,
  signedUrl: string,
): InterviewNotesDTO {
  return {
    fileId: model.id,
    fileName: model.original_file_name,
    signedUrl,
  };
}

export const toProjectDTO = (project: Project): ProjectDTO => {
  return {
    id: project.id,
    projectName: project.project_name,
    isArchived: project.is_archived,
  };
};

export const toUserTermRecordDTO = (
  user_term_record: UserTermRecord,
): UserTermRecordDTO => {
  return {
    userId: user_term_record.user_id,
    projectId: user_term_record.project_id,
    positionId: user_term_record.position_id,
    term: user_term_record.term,
  };
};
export const toPositionDTO = (position: Position): PositionDTO => {
  return {
    title: position.title,
    isArchived: position.is_archived,
  };
};

export const toDepartmentDTO = (department: Department): DepartmentDTO => {
  return {
    slug: department.slug,
    name: department.name,
  };
};

export function toInterviewInviteDTO(
  group: InterviewGroup,
): InterviewInviteDTO {
  const interviewers = new Map<string, UserDTO>();
  const interviewees = new Map<
    string,
    InterviewInviteDTO["interviewees"][number]
  >();

  (group.team ?? []).forEach((delegation) => {
    if (delegation.interviewer) {
      const interviewer = toUserDTO(delegation.interviewer);
      interviewers.set(interviewer.id, interviewer);
    }
    const record = delegation.record?.applicant_record;
    if (record?.applicant) {
      interviewees.set(record.id, {
        firstName: record.applicant.first_name,
        lastName: record.applicant.last_name,
        position: record.position,
      });
    }
  });

  return {
    id: group.id,
    status: group.status,
    schedulingLink: group.scheduling_link,
    position:
      [...interviewees.values()].map((person) => person.position).sort()[0] ??
      "",
    interviewers: [...interviewers.values()],
    interviewees: [...interviewees.values()],
  };
}

export function toInterviewUnmatchedApplicantsByPositionDTO(
  position: Position,
): InterviewUnmatchedApplicantsByPositionDTO {
  return {
    position: position.title,
    applicants: position.applicant_records.map((record) => ({
      applicantRecordId: record.id,
      // Required by the unmatched-applicant query's inner join.
      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      interviewedApplicantRecordId: record.interviewed_applicant_record!.id,
      firstName: record.applicant.first_name,
      lastName: record.applicant.last_name,
    })),
  };
}

export function toMembersDashboardRowDTO(member: User): MembersDashboardRowDTO {
  const termRecords = member.user_term_records ?? [];
  const currRecord = termRecords.length > 0 ? termRecords[0] : null;
  const firstRecord =
    termRecords.length > 0 ? termRecords[termRecords.length - 1] : null;

  return {
    id: member.id,
    firstName: member.first_name,
    lastName: member.last_name,
    role: currRecord?.position_id ?? null,
    team: currRecord?.project?.project_name ?? null,
    joined: firstRecord ? new Date(firstRecord.createdAt).toISOString() : null,
    isArchived: member.is_archived,
  };
}

export function toTeamsDashboardTeamDTO(
  project: Project,
): TeamsDashboardTeamDTO {
  const membersByUser = new Map<
    number,
    {
      id: number;
      firstName: string;
      lastName: string;
      role: string | null;
      joinedAt: number | null;
      latestJoinedAt: number | null;
      termCount: number;
      isArchived: boolean;
    }
  >();

  (project.user_term_records ?? []).forEach((record) => {
    const { user } = record;
    if (!user) return;

    const joinedAt = record.createdAt
      ? new Date(record.createdAt).getTime()
      : null;
    const existing = membersByUser.get(user.id);

    if (!existing) {
      membersByUser.set(user.id, {
        id: user.id,
        firstName: user.first_name,
        lastName: user.last_name,
        role: record.position_id,
        joinedAt,
        latestJoinedAt: joinedAt,
        termCount: 1,
        isArchived: user.is_archived,
      });
      return;
    }

    existing.termCount += 1;
    if (
      joinedAt !== null &&
      (existing.joinedAt === null || joinedAt < existing.joinedAt)
    ) {
      existing.joinedAt = joinedAt;
    }
    if (
      joinedAt !== null &&
      (existing.latestJoinedAt === null || joinedAt >= existing.latestJoinedAt)
    ) {
      existing.latestJoinedAt = joinedAt;
      existing.role = record.position_id;
    }
  });

  const members = [...membersByUser.values()]
    .map((member) => ({
      id: member.id,
      firstName: member.firstName,
      lastName: member.lastName,
      role: member.role,
      joined:
        member.joinedAt === null
          ? null
          : new Date(member.joinedAt).toISOString(),
      termsOnProject: String(member.termCount),
      isArchived: member.isArchived,
    }))
    .sort(
      (left, right) =>
        left.lastName.localeCompare(right.lastName) ||
        left.firstName.localeCompare(right.firstName),
    );

  return {
    id: project.id,
    projectName: project.project_name,
    isArchived: project.is_archived,
    members,
  };
}

export function toMembersDashboardSidePanelDTO(
  member: User,
): MembersDashboardSidePanelDTO {
  const termRecords = member.user_term_records ?? [];

  return {
    ...toMembersDashboardRowDTO(member),
    pastTeams: termRecords.slice(1).map((record) => ({
      team: record.project?.project_name ?? null,
      role: record.position_id,
      term: record.term,
    })),
  };
}
