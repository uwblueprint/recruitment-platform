/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never;
    };
import { TypedDocumentNode as DocumentNode } from "@graphql-typed-document-node/core";
export type ApplicationStatus =
  | "APPLIED"
  | "INTERVIEWED"
  | "IN_REVIEW"
  | "OFFERED"
  | "REJECTED"
  | "REVIEWED"
  | "SELECTED";

export type CreateAdminCommentDto = {
  applicantRecordId: string | number;
  comment: string;
  userId: string | number;
};

export type DashboardView = "ALL" | "CONFLICTS" | "SHORTLISTED";

export type InterviewConflict =
  | "APPLICANT_CONFLICT"
  | "APPLICANT_NO_RESPONSE"
  | "CANNOT_ATTEND"
  | "PARTNER_NO_RESPONSE";

export type InterviewDashboardFilters = {
  applicationStatuses?: Array<ApplicationStatus> | null | undefined;
  bookmarked?: boolean | null | undefined;
  department?: string | null | undefined;
  positions?: Array<string> | null | undefined;
  scoreRanges?: Array<string> | null | undefined;
  search?: string | null | undefined;
  skillCategories?: Array<SkillCategory> | null | undefined;
  years?: Array<string> | null | undefined;
};

export type InterviewDashboardSortBy =
  | "APPLICATION_STATUS"
  | "FIRST_NAME"
  | "INTERVIEWER_1"
  | "INTERVIEWER_2"
  | "INTERVIEW_SCORE"
  | "LAST_NAME"
  | "POSITION";

export type InterviewGroupStatus =
  | "AVAILABILITY_PENDING"
  | "INVITES_SENT"
  | "READY_TO_INTERVIEW";

export type InterviewInput = {
  comments?: string | null | undefined;
  desireToLearn?: number | null | undefined;
  passionFSG?: number | null | undefined;
  skill?: number | null | undefined;
  skillCategory?: SkillCategory | null | undefined;
  teamPlayer?: number | null | undefined;
};

export type InterviewInvitesFilters = {
  positions?: Array<string> | null | undefined;
  search?: string | null | undefined;
};

export type InterviewStatus =
  | "COMPLETE"
  | "CONFLICT_REPORTED"
  | "IN_PROGRESS"
  | "NEEDS_REVIEW";

export type ReviewDashboardFilters = {
  applicationStatuses?: Array<ApplicationStatus> | null | undefined;
  bookmarked?: boolean | null | undefined;
  department?: string | null | undefined;
  positions?: Array<string> | null | undefined;
  scoreRanges?: Array<string> | null | undefined;
  search?: string | null | undefined;
  skillCategories?: Array<SkillCategory> | null | undefined;
  years?: Array<string> | null | undefined;
};

export type ReviewDashboardSortBy =
  | "APPLICATION_STATUS"
  | "CHOICE"
  | "FIRST_NAME"
  | "LAST_NAME"
  | "REVIEWER_1"
  | "REVIEWER_2"
  | "TIMES_APPLIED"
  | "TOTAL_SCORE";

export type ReviewInput = {
  comments?: string | null | undefined;
  desireToLearn?: number | null | undefined;
  passionFSG?: number | null | undefined;
  skill?: number | null | undefined;
  skillCategory?: SkillCategory | null | undefined;
  teamPlayer?: number | null | undefined;
};

export type ReviewStatus = "CONFLICT" | "DONE" | "IN_PROGRESS" | "TODO";

export type Role = "Admin" | "SuperAdmin" | "User";

export type SkillCategory = "INTERMEDIATE" | "JUNIOR" | "SENIOR";

export type UpdateAdminCommentDto = {
  comment: string;
};

export type UpdateInterviewGroupDto = {
  schedulingLink?: string | null | undefined;
  status?: InterviewGroupStatus | null | undefined;
};

export type UpdateReviewedApplicantRecordDto = {
  review?: ReviewInput | null | undefined;
  reviewerHasConflict?: boolean | null | undefined;
  status?: ReviewStatus | null | undefined;
};

export type AdminCommentsByApplicantRecordIdQueryVariables = Exact<{
  applicantRecordId: string | number;
}>;

export type AdminCommentsByApplicantRecordIdQuery = {
  adminCommentsByApplicantRecordId: Array<{
    id: string;
    userId: string;
    applicantRecordId: string;
    comment: string;
    createdAt: string;
    updatedAt: string;
  }>;
};

export type ApplicationQueryVariables = Exact<{
  applicantRecordId: string | number;
}>;

export type ApplicationQuery = {
  application: {
    id: string;
    academicOrCoop: string;
    academicYear: string;
    email: string;
    firstName: string;
    lastName: string;
    heardFrom: string;
    locationPreference: string;
    program: string;
    pronouns: string;
    pronounsSpecified: string;
    resumeUrl: string;
    status: ApplicationStatus;
    term: string;
    timesApplied: string;
    roleSpecificQuestions: Array<{ question: string; answer: string }>;
    shortAnswerQuestions: Array<{ question: string; answer: string }>;
  };
};

export type BulkUpdateApplicantRecordsStatusMutationVariables = Exact<{
  ids: Array<string | number> | string | number;
  status: ApplicationStatus;
}>;

export type BulkUpdateApplicantRecordsStatusMutation = {
  bulkUpdateApplicantRecordsStatus: Array<{
    id: string;
    status: ApplicationStatus;
  }>;
};

export type CanAccessInterviewQueryVariables = Exact<{
  applicantRecordId: string | number;
}>;

export type CanAccessInterviewQuery = { canAccessInterview: boolean };

export type CanAccessInterviewGroupQueryVariables = Exact<{
  groupId: string | number;
}>;

export type CanAccessInterviewGroupQuery = { canAccessInterviewGroup: boolean };

export type CanReviewApplicantQueryVariables = Exact<{
  applicantRecordId: string | number;
}>;

export type CanReviewApplicantQuery = { canReviewApplicant: boolean };

export type CreateAdminCommentMutationVariables = Exact<{
  adminComment: CreateAdminCommentDto;
}>;

export type CreateAdminCommentMutation = {
  createAdminComment: {
    id: string;
    userId: string;
    applicantRecordId: string;
    comment: string;
    createdAt: string;
    updatedAt: string;
  };
};

export type DashboardFilterOptionsQueryVariables = Exact<{
  department?: string | null | undefined;
}>;

export type DashboardFilterOptionsQuery = {
  dashboardFilterOptions: {
    positions: Array<{ value: string; label: string }>;
    applicationStatuses: Array<{ value: string; label: string }>;
    skillCategories: Array<{ value: string; label: string }>;
    scoreRanges: Array<{ value: string; label: string }>;
    years: Array<{ value: string; label: string }>;
    bookmarked: Array<{ value: string; label: string }>;
  };
};

export type DeleteAdminCommentByIdMutationVariables = Exact<{
  id: string | number;
}>;

export type DeleteAdminCommentByIdMutation = {
  deleteAdminCommentById: { id: string };
};

export type DepartmentsQueryVariables = Exact<{ [key: string]: never }>;

export type DepartmentsQuery = {
  departments: Array<{ slug: string; name: string }>;
};

export type DeleteUserByIdMutationVariables = Exact<{
  id: string | number;
}>;

export type DeleteUserByIdMutation = { deleteUserById: string | null };

export type InterviewApplicationQueryVariables = Exact<{
  applicantRecordId: string | number;
}>;

export type InterviewApplicationQuery = {
  interviewApplication: {
    id: string;
    academicOrCoop: string;
    academicYear: string;
    email: string;
    firstName: string;
    lastName: string;
    heardFrom: string;
    locationPreference: string;
    program: string;
    pronouns: string;
    pronounsSpecified: string;
    resumeUrl: string;
    status: ApplicationStatus;
    term: string;
    timesApplied: string;
    roleSpecificQuestions: Array<{ question: string; answer: string }>;
    shortAnswerQuestions: Array<{ question: string; answer: string }>;
  };
};

export type InterviewDashboardQueryVariables = Exact<{
  pageNumber: number;
  resultsPerPage: number;
  sortBy?: InterviewDashboardSortBy | null | undefined;
  view?: DashboardView | null | undefined;
  sortAscending?: boolean | null | undefined;
  filters?: InterviewDashboardFilters | null | undefined;
}>;

export type InterviewDashboardQuery = {
  interviewDashboard: Array<{
    applicantRecordId: string;
    firstName: string;
    lastName: string;
    position: string;
    applicationStatus: ApplicationStatus;
    isApplicantFlagged: boolean;
    hasRoleConflict: boolean;
    interviewScore: number | null;
    interviewers: Array<{
      interviewHasConflict: InterviewConflict | null;
      userInfo: { id: string; firstName: string; lastName: string };
    }>;
  }>;
};

export type InterviewDashboardCountsQueryVariables = Exact<{
  filters?: InterviewDashboardFilters | null | undefined;
}>;

export type InterviewDashboardCountsQuery = {
  interviewDashboardCounts: {
    all: number;
    shortlisted: number;
    conflicts: number;
  };
};

export type InterviewDashboardSidePanelQueryVariables = Exact<{
  applicantRecordId: string | number;
}>;

export type InterviewDashboardSidePanelQuery = {
  interviewDashboardSidePanel: {
    firstName: string;
    lastName: string;
    term: string;
    program: string;
    position: string;
    resumeUrl: string;
    applicationStatus: ApplicationStatus;
    skillCategory: SkillCategory | null;
    isApplicantFlagged: boolean;
    hasRoleConflict: boolean;
    isShortlistedForOffer: boolean;
    interviewStatus: InterviewStatus | null;
    interviewScore: number | null;
    interviewedApplicantRecordId: string | null;
    interviewDate: string | null;
    interviewers: Array<{ firstName: string; lastName: string }>;
    interview: {
      skill: number | null;
      passionFSG: number | null;
      teamPlayer: number | null;
      desireToLearn: number | null;
      comments: string | null;
    } | null;
  };
};

export type InterviewGroupQueryVariables = Exact<{
  groupId: string | number;
}>;

export type InterviewGroupQuery = {
  interviewGroup: {
    id: string;
    schedulingLink: string | null;
    status: InterviewGroupStatus;
  };
};

export type InterviewInvitesQueryVariables = Exact<{
  pageNumber: number;
  resultsPerPage: number;
  status?:
    | Array<InterviewGroupStatus>
    | InterviewGroupStatus
    | null
    | undefined;
  filters?: InterviewInvitesFilters | null | undefined;
}>;

export type InterviewInvitesQuery = {
  interviewInvites: Array<{
    id: string;
    position: string;
    schedulingLink: string | null;
    status: InterviewGroupStatus;
    interviewers: Array<{ id: string; firstName: string; lastName: string }>;
    interviewees: Array<{
      firstName: string;
      lastName: string;
      position: string;
    }>;
  }>;
};

export type InterviewInvitesCountsQueryVariables = Exact<{
  filters?: InterviewInvitesFilters | null | undefined;
}>;

export type InterviewInvitesCountsQuery = {
  interviewInvitesCounts: { ready: number; sent: number };
};

export type InterviewNotesQueryVariables = Exact<{
  interviewedApplicantRecordId: string | number;
}>;

export type InterviewNotesQuery = {
  interviewNotes: {
    fileId: string;
    fileName: string;
    signedUrl: string;
  } | null;
};

export type InterviewReviewDetailsQueryVariables = Exact<{
  applicantRecordId: string | number;
}>;

export type InterviewReviewDetailsQuery = {
  interviewReviewDetails: {
    applicantRecord: {
      id: string;
      position: string;
      combinedReviewScore: number | null;
    };
    reviewedApplicantRecords: Array<{
      reviewer: {
        id: string;
        firstName: string;
        lastName: string;
        email: string;
        role: Role;
        position: string | null;
        isArchived: boolean;
      };
      reviewedApplicantRecord: {
        status: string;
        score: number | null;
        reviewerHasConflict: boolean;
        review: {
          passionFSG: number | null;
          teamPlayer: number | null;
          desireToLearn: number | null;
          skill: number | null;
          skillCategory: SkillCategory | null;
          comments: string | null;
        } | null;
      };
    }>;
  };
};

export type InterviewUnmatchedApplicantsQueryVariables = Exact<{
  [key: string]: never;
}>;

export type InterviewUnmatchedApplicantsQuery = {
  interviewUnmatchedApplicants: Array<{
    position: string;
    applicants: Array<{
      applicantRecordId: string;
      interviewedApplicantRecordId: string;
      firstName: string;
      lastName: string;
    }>;
  }>;
};

export type InterviewedApplicantRecordByApplicantRecordIdQueryVariables =
  Exact<{
    applicantRecordId: string | number;
  }>;

export type InterviewedApplicantRecordByApplicantRecordIdQuery = {
  interviewedApplicantRecordByApplicantRecordId: {
    id: string;
    applicantRecordId: string;
    score: number | null;
    status: InterviewStatus;
    interviewNotesId: string | null;
    interviewJson: {
      passionFSG: number | null;
      teamPlayer: number | null;
      desireToLearn: number | null;
      skill: number | null;
      skillCategory: SkillCategory | null;
      comments: string | null;
    } | null;
  };
};

export type InterviewedApplicantsByUserIdQueryVariables = Exact<{
  userId: string | number;
}>;

export type InterviewedApplicantsByUserIdQuery = {
  interviewedApplicantsByUserId: Array<{
    applicantRecordId: string;
    interviewStatus: InterviewStatus;
    applicantFirstName: string;
    applicantLastName: string;
  }>;
};

export type InterviewedPairingsByUserIdQueryVariables = Exact<{
  userId: string | number;
}>;

export type InterviewedPairingsByUserIdQuery = {
  interviewedPairingsByUserId: Array<{
    interviewedGroupId: string;
    interviewGroupStatus: InterviewGroupStatus;
    groupMembers: Array<{
      id: string;
      firstName: string;
      lastName: string;
      email: string;
      role: Role;
      position: string | null;
      isArchived: boolean;
    }>;
  }>;
};

export type InterviewersByGroupIdQueryVariables = Exact<{
  groupId: string | number;
}>;

export type InterviewersByGroupIdQuery = {
  interviewersByGroupId: Array<{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: Role;
    position: string | null;
    isArchived: boolean;
  }>;
};

export type IsAuthorizedByRoleQueryVariables = Exact<{
  accessToken: string;
  roles: Array<Role> | Role;
}>;

export type IsAuthorizedByRoleQuery = { isAuthorizedByRole: boolean };

export type LoginMutationVariables = Exact<{
  email: string;
  password: string;
}>;

export type LoginMutation = {
  login: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: Role;
    position: string | null;
    isArchived: boolean;
    accessToken: string;
  };
};

export type LoginWithGoogleMutationVariables = Exact<{
  idToken: string;
}>;

export type LoginWithGoogleMutation = {
  loginWithGoogle: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: Role;
    position: string | null;
    isArchived: boolean;
    accessToken: string;
    refreshToken: string;
  };
};

export type LogoutMutationVariables = Exact<{
  userId: string | number;
}>;

export type LogoutMutation = { logout: string | null };

export type MembersDashboardQueryVariables = Exact<{
  pageNumber: number;
  resultsPerPage: number;
}>;

export type MembersDashboardQuery = {
  membersDashboard: Array<{
    id: string;
    firstName: string;
    lastName: string;
    role: string | null;
    team: string | null;
    joined: string | null;
    isArchived: boolean;
  }>;
};

export type MembersDashboardCountQueryVariables = Exact<{
  [key: string]: never;
}>;

export type MembersDashboardCountQuery = { membersDashboardCount: number };

export type MembersDashboardSidePanelQueryVariables = Exact<{
  userId: string | number;
}>;

export type MembersDashboardSidePanelQuery = {
  membersDashboardSidePanel: {
    id: string;
    firstName: string;
    lastName: string;
    role: string | null;
    team: string | null;
    joined: string | null;
    isArchived: boolean;
    pastTeams: Array<{ team: string | null; role: string; term: string }>;
  };
};

export type PositionsQueryVariables = Exact<{
  isArchived?: boolean | null | undefined;
}>;

export type PositionsQuery = {
  positions: Array<{ title: string; isArchived: boolean }>;
};

export type ProjectsQueryVariables = Exact<{
  isArchived?: boolean | null | undefined;
}>;

export type ProjectsQuery = {
  projects: Array<{ id: string; projectName: string; isArchived: boolean }>;
};

export type ReassignInterviewerMutationVariables = Exact<{
  applicantRecordId: string | number;
  oldInterviewerId: string | number;
  newInterviewerId: string | number;
}>;

export type ReassignInterviewerMutation = {
  reassignInterviewer: {
    interviewedApplicantRecordId: string;
    interviewerId: string;
    groupId: string;
  };
};

export type ReassignReviewerMutationVariables = Exact<{
  applicantRecordId: string | number;
  oldReviewerId: string | number;
  newReviewerId: string | number;
}>;

export type ReassignReviewerMutation = {
  reassignReviewer: {
    applicantRecordId: string;
    reviewerId: string;
    status: string;
  };
};

export type RefreshMutationVariables = Exact<{
  refreshToken: string;
}>;

export type RefreshMutation = { refresh: string };

export type ReportInterviewConflictMutationVariables = Exact<{
  interviewedApplicantRecordId: string | number;
  interviewerId: string | number;
  interviewHasConflict: InterviewConflict;
}>;

export type ReportInterviewConflictMutation = {
  reportInterviewConflict: { id: string; status: InterviewStatus };
};

export type ReportReviewConflictMutationVariables = Exact<{
  applicantRecordId: string | number;
  reviewerId: string | number;
}>;

export type ReportReviewConflictMutation = {
  reportReviewConflict: {
    applicantRecordId: string;
    reviewerId: string;
    status: string;
    score: number | null;
    reviewerHasConflict: boolean;
  };
};

export type ReviewDashboardQueryVariables = Exact<{
  pageNumber: number;
  resultsPerPage: number;
  sortBy?: ReviewDashboardSortBy | null | undefined;
  sortAscending?: boolean | null | undefined;
  filters?: ReviewDashboardFilters | null | undefined;
  view?: DashboardView | null | undefined;
}>;

export type ReviewDashboardQuery = {
  reviewDashboard: Array<{
    applicantRecordId: string;
    firstName: string;
    lastName: string;
    position: string;
    timesApplied: string;
    applicationStatus: ApplicationStatus;
    choice: number;
    totalScore: number | null;
    isApplicantFlagged: boolean;
    hasRoleConflict: boolean;
    reviewers: Array<{
      reviewerHasConflict: boolean;
      userInfo: {
        id: string;
        firstName: string;
        lastName: string;
        email: string;
        position: string | null;
        role: Role;
        isArchived: boolean;
      };
    }>;
  }>;
};

export type ReviewDashboardApplicantRecordIdsQueryVariables = Exact<{
  sortBy?: ReviewDashboardSortBy | null | undefined;
  sortAscending?: boolean | null | undefined;
  filters?: ReviewDashboardFilters | null | undefined;
}>;

export type ReviewDashboardApplicantRecordIdsQuery = {
  reviewDashboardApplicantRecordIds: Array<string>;
};

export type ReviewDashboardCsvQueryVariables = Exact<{ [key: string]: never }>;

export type ReviewDashboardCsvQuery = { reviewDashboardCSV: string };

export type ReviewDashboardCountsQueryVariables = Exact<{
  filters?: ReviewDashboardFilters | null | undefined;
}>;

export type ReviewDashboardCountsQuery = {
  reviewDashboardCounts: {
    all: number;
    shortlisted: number;
    conflicts: number;
  };
};

export type ReviewDashboardSidePanelQueryVariables = Exact<{
  applicantRecordId: string | number;
}>;

export type ReviewDashboardSidePanelQuery = {
  reviewDashboardSidePanel: {
    firstName: string;
    lastName: string;
    position: string;
    program: string;
    academicYear: string;
    resumeUrl: string;
    applicationStatus: ApplicationStatus;
    skillCategory: SkillCategory | null;
    shortlistedForInterview: boolean;
    isApplicantFlagged: boolean;
    hasRoleConflict: boolean;
    reviewDetails: Array<{
      reviewStatus: ReviewStatus;
      reviewer: { id: string; firstName: string; lastName: string };
      review: {
        passionFSG: number | null;
        teamPlayer: number | null;
        desireToLearn: number | null;
        skill: number | null;
        skillCategory: SkillCategory | null;
        comments: string | null;
      } | null;
    }>;
  };
};

export type ReviewedApplicantRecordsByApplicantRecordIdQueryVariables = Exact<{
  applicantRecordId: string | number;
}>;

export type ReviewedApplicantRecordsByApplicantRecordIdQuery = {
  reviewedApplicantRecordsByApplicantRecordId: {
    applicantRecord: {
      id: string;
      position: string;
      combinedReviewScore: number | null;
    };
    reviewedApplicantRecords: Array<{
      reviewer: {
        id: string;
        firstName: string;
        lastName: string;
        email: string;
        role: Role;
        position: string | null;
        isArchived: boolean;
      };
      reviewedApplicantRecord: {
        status: string;
        score: number | null;
        reviewerHasConflict: boolean;
        review: {
          passionFSG: number | null;
          teamPlayer: number | null;
          desireToLearn: number | null;
          skill: number | null;
          skillCategory: SkillCategory | null;
          comments: string | null;
        } | null;
      };
    }>;
  };
};

export type ReviewedApplicantsByUserIdQueryVariables = Exact<{
  userId: string | number;
}>;

export type ReviewedApplicantsByUserIdQuery = {
  reviewedApplicantsByUserId: Array<{
    applicantRecordId: string;
    reviewStatus: ReviewStatus;
    applicantFirstName: string;
    applicantLastName: string;
  }>;
};

export type SendOfferEmailsMutationVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;

export type SendOfferEmailsMutation = {
  sendOfferEmails: {
    sent: Array<string>;
    failed: Array<{ to: string; error: string }>;
  };
};

export type SendRejectionEmailsMutationVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;

export type SendRejectionEmailsMutation = {
  sendRejectionEmails: {
    sent: Array<string>;
    failed: Array<{ to: string; error: string }>;
  };
};

export type SubmitInterviewScoresMutationVariables = Exact<{
  interviewedApplicantRecordId: string | number;
  interviewJson: InterviewInput;
}>;

export type SubmitInterviewScoresMutation = {
  submitInterviewScores: {
    id: string;
    score: number | null;
    status: InterviewStatus;
    interviewJson: {
      passionFSG: number | null;
      teamPlayer: number | null;
      desireToLearn: number | null;
      skill: number | null;
      skillCategory: SkillCategory | null;
      comments: string | null;
    } | null;
  };
};

export type TeamsDashboardQueryVariables = Exact<{
  isArchived?: boolean | null | undefined;
}>;

export type TeamsDashboardQuery = {
  teamsDashboard: Array<{
    id: string;
    projectName: string;
    isArchived: boolean;
    members: Array<{
      id: string;
      firstName: string;
      lastName: string;
      role: string | null;
      joined: string | null;
      termsOnProject: string;
      isArchived: boolean;
    }>;
  }>;
};

export type UpdateAdminCommentMutationVariables = Exact<{
  id: string | number;
  adminComment: UpdateAdminCommentDto;
}>;

export type UpdateAdminCommentMutation = {
  updateAdminComment: {
    id: string;
    userId: string;
    applicantRecordId: string;
    comment: string;
    createdAt: string;
    updatedAt: string;
  };
};

export type UpdateApplicantRecordIsApplicantFlaggedMutationVariables = Exact<{
  id: string | number;
  flagValue: boolean;
}>;

export type UpdateApplicantRecordIsApplicantFlaggedMutation = {
  updateApplicantRecordIsApplicantFlagged: {
    id: string;
    isApplicantFlagged: boolean;
  };
};

export type UpdateApplicantRecordShortlistedForInterviewMutationVariables =
  Exact<{
    id: string | number;
    shortlistedValue: boolean;
  }>;

export type UpdateApplicantRecordShortlistedForInterviewMutation = {
  updateApplicantRecordShortlistedForInterview: {
    id: string;
    isShortlistedForInterview: boolean;
  };
};

export type UpdateApplicantRecordStatusMutationVariables = Exact<{
  id: string | number;
  status: ApplicationStatus;
}>;

export type UpdateApplicantRecordStatusMutation = {
  updateApplicantRecordStatus: { id: string; status: ApplicationStatus };
};

export type UpdateInterviewGroupMutationVariables = Exact<{
  groupId: string | number;
  interviewGroup: UpdateInterviewGroupDto;
}>;

export type UpdateInterviewGroupMutation = {
  updateInterviewGroup: {
    id: string;
    schedulingLink: string | null;
    status: InterviewGroupStatus;
  };
};

export type UpdateInterviewGroupSchedulingLinkMutationVariables = Exact<{
  groupId: string | number;
  schedulingLink: string;
}>;

export type UpdateInterviewGroupSchedulingLinkMutation = {
  updateInterviewGroupSchedulingLink: {
    id: string;
    schedulingLink: string | null;
    status: InterviewGroupStatus;
  };
};

export type UpdateReviewedApplicantRecordMutationVariables = Exact<{
  applicantRecordId: string | number;
  reviewerId: string | number;
  reviewedApplicantRecord: UpdateReviewedApplicantRecordDto;
}>;

export type UpdateReviewedApplicantRecordMutation = {
  updateReviewedApplicantRecord: {
    applicantRecordId: string;
    reviewerId: string;
    status: string;
    score: number | null;
    reviewerHasConflict: boolean;
  };
};

export type UploadInterviewNotesMutationVariables = Exact<{
  interviewedApplicantRecordId: string | number;
  file: File;
}>;

export type UploadInterviewNotesMutation = {
  uploadInterviewNotes: { fileId: string; fileName: string; signedUrl: string };
};

export type UsersByPositionQueryVariables = Exact<{
  position: string;
}>;

export type UsersByPositionQuery = {
  usersByPosition: Array<{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: Role;
    position: string | null;
    isArchived: boolean;
  } | null>;
};

export const AdminCommentsByApplicantRecordIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AdminCommentsByApplicantRecordId" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "adminCommentsByApplicantRecordId" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "userId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
                { kind: "Field", name: { kind: "Name", value: "comment" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AdminCommentsByApplicantRecordIdQuery,
  AdminCommentsByApplicantRecordIdQueryVariables
>;
export const ApplicationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Application" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "application" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "academicOrCoop" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "academicYear" },
                },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "heardFrom" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "locationPreference" },
                },
                { kind: "Field", name: { kind: "Name", value: "program" } },
                { kind: "Field", name: { kind: "Name", value: "pronouns" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "pronounsSpecified" },
                },
                { kind: "Field", name: { kind: "Name", value: "resumeUrl" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "roleSpecificQuestions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "question" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "answer" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "shortAnswerQuestions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "question" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "answer" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "term" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "timesApplied" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApplicationQuery, ApplicationQueryVariables>;
export const BulkUpdateApplicantRecordsStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "BulkUpdateApplicantRecordsStatus" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ids" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ID" },
                },
              },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "status" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ApplicationStatus" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "bulkUpdateApplicantRecordsStatus" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "ids" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ids" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "status" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  BulkUpdateApplicantRecordsStatusMutation,
  BulkUpdateApplicantRecordsStatusMutationVariables
>;
export const CanAccessInterviewDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "CanAccessInterview" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "canAccessInterview" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CanAccessInterviewQuery,
  CanAccessInterviewQueryVariables
>;
export const CanAccessInterviewGroupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "CanAccessInterviewGroup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "groupId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "canAccessInterviewGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "groupId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "groupId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CanAccessInterviewGroupQuery,
  CanAccessInterviewGroupQueryVariables
>;
export const CanReviewApplicantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "CanReviewApplicant" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "canReviewApplicant" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CanReviewApplicantQuery,
  CanReviewApplicantQueryVariables
>;
export const CreateAdminCommentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateAdminComment" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "adminComment" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "CreateAdminCommentDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createAdminComment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "adminComment" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "adminComment" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "userId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
                { kind: "Field", name: { kind: "Name", value: "comment" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateAdminCommentMutation,
  CreateAdminCommentMutationVariables
>;
export const DashboardFilterOptionsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DashboardFilterOptions" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "department" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "dashboardFilterOptions" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "department" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "department" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "positions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "value" } },
                      { kind: "Field", name: { kind: "Name", value: "label" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicationStatuses" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "value" } },
                      { kind: "Field", name: { kind: "Name", value: "label" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "skillCategories" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "value" } },
                      { kind: "Field", name: { kind: "Name", value: "label" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "scoreRanges" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "value" } },
                      { kind: "Field", name: { kind: "Name", value: "label" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "years" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "value" } },
                      { kind: "Field", name: { kind: "Name", value: "label" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "bookmarked" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "value" } },
                      { kind: "Field", name: { kind: "Name", value: "label" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DashboardFilterOptionsQuery,
  DashboardFilterOptionsQueryVariables
>;
export const DeleteAdminCommentByIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteAdminCommentById" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteAdminCommentById" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteAdminCommentByIdMutation,
  DeleteAdminCommentByIdMutationVariables
>;
export const DepartmentsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Departments" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "departments" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DepartmentsQuery, DepartmentsQueryVariables>;
export const DeleteUserByIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteUserById" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteUserById" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteUserByIdMutation,
  DeleteUserByIdMutationVariables
>;
export const InterviewApplicationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InterviewApplication" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "interviewApplication" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "academicOrCoop" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "academicYear" },
                },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "heardFrom" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "locationPreference" },
                },
                { kind: "Field", name: { kind: "Name", value: "program" } },
                { kind: "Field", name: { kind: "Name", value: "pronouns" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "pronounsSpecified" },
                },
                { kind: "Field", name: { kind: "Name", value: "resumeUrl" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "roleSpecificQuestions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "question" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "answer" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "shortAnswerQuestions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "question" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "answer" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "term" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "timesApplied" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InterviewApplicationQuery,
  InterviewApplicationQueryVariables
>;
export const InterviewDashboardDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InterviewDashboard" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "pageNumber" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "resultsPerPage" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sortBy" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "InterviewDashboardSortBy" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "view" } },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "DashboardView" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sortAscending" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filters" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "InterviewDashboardFilters" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "interviewDashboard" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "pageNumber" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "pageNumber" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "resultsPerPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "resultsPerPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "sortBy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "sortBy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "view" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "view" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "sortAscending" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "sortAscending" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filters" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filters" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicationStatus" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "isApplicantFlagged" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "hasRoleConflict" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "userInfo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "interviewHasConflict" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewScore" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InterviewDashboardQuery,
  InterviewDashboardQueryVariables
>;
export const InterviewDashboardCountsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InterviewDashboardCounts" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filters" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "InterviewDashboardFilters" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "interviewDashboardCounts" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "filters" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filters" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "all" } },
                { kind: "Field", name: { kind: "Name", value: "shortlisted" } },
                { kind: "Field", name: { kind: "Name", value: "conflicts" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InterviewDashboardCountsQuery,
  InterviewDashboardCountsQueryVariables
>;
export const InterviewDashboardSidePanelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InterviewDashboardSidePanel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "interviewDashboardSidePanel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "term" } },
                { kind: "Field", name: { kind: "Name", value: "program" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                { kind: "Field", name: { kind: "Name", value: "resumeUrl" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicationStatus" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "skillCategory" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "isApplicantFlagged" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "hasRoleConflict" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "isShortlistedForOffer" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interview" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "skill" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "passionFSG" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "teamPlayer" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "desireToLearn" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "comments" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewStatus" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewScore" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewedApplicantRecordId" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewDate" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InterviewDashboardSidePanelQuery,
  InterviewDashboardSidePanelQueryVariables
>;
export const InterviewGroupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InterviewGroup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "groupId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "interviewGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "groupId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "groupId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "schedulingLink" },
                },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<InterviewGroupQuery, InterviewGroupQueryVariables>;
export const InterviewInvitesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InterviewInvites" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "pageNumber" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "resultsPerPage" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "status" },
          },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: {
                kind: "NamedType",
                name: { kind: "Name", value: "InterviewGroupStatus" },
              },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filters" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "InterviewInvitesFilters" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "interviewInvites" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "pageNumber" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "pageNumber" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "resultsPerPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "resultsPerPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "status" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filters" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filters" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewees" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "position" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "schedulingLink" },
                },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InterviewInvitesQuery,
  InterviewInvitesQueryVariables
>;
export const InterviewInvitesCountsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InterviewInvitesCounts" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filters" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "InterviewInvitesFilters" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "interviewInvitesCounts" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "filters" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filters" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "ready" } },
                { kind: "Field", name: { kind: "Name", value: "sent" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InterviewInvitesCountsQuery,
  InterviewInvitesCountsQueryVariables
>;
export const InterviewNotesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InterviewNotes" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "interviewedApplicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "interviewNotes" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "interviewedApplicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "interviewedApplicantRecordId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "fileId" } },
                { kind: "Field", name: { kind: "Name", value: "fileName" } },
                { kind: "Field", name: { kind: "Name", value: "signedUrl" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<InterviewNotesQuery, InterviewNotesQueryVariables>;
export const InterviewReviewDetailsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InterviewReviewDetails" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "interviewReviewDetails" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantRecord" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "position" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "combinedReviewScore" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "reviewedApplicantRecords" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "reviewer" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "email" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "role" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "position" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "isArchived" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: {
                          kind: "Name",
                          value: "reviewedApplicantRecord",
                        },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "review" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "passionFSG" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "teamPlayer" },
                                  },
                                  {
                                    kind: "Field",
                                    name: {
                                      kind: "Name",
                                      value: "desireToLearn",
                                    },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "skill" },
                                  },
                                  {
                                    kind: "Field",
                                    name: {
                                      kind: "Name",
                                      value: "skillCategory",
                                    },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "comments" },
                                  },
                                ],
                              },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "status" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "score" },
                            },
                            {
                              kind: "Field",
                              name: {
                                kind: "Name",
                                value: "reviewerHasConflict",
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InterviewReviewDetailsQuery,
  InterviewReviewDetailsQueryVariables
>;
export const InterviewUnmatchedApplicantsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InterviewUnmatchedApplicants" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "interviewUnmatchedApplicants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "position" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicants" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "applicantRecordId" },
                      },
                      {
                        kind: "Field",
                        name: {
                          kind: "Name",
                          value: "interviewedApplicantRecordId",
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InterviewUnmatchedApplicantsQuery,
  InterviewUnmatchedApplicantsQueryVariables
>;
export const InterviewedApplicantRecordByApplicantRecordIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: {
        kind: "Name",
        value: "InterviewedApplicantRecordByApplicantRecordId",
      },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: {
              kind: "Name",
              value: "interviewedApplicantRecordByApplicantRecordId",
            },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
                { kind: "Field", name: { kind: "Name", value: "score" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewNotesId" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewJson" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "passionFSG" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "teamPlayer" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "desireToLearn" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "skill" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "skillCategory" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "comments" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InterviewedApplicantRecordByApplicantRecordIdQuery,
  InterviewedApplicantRecordByApplicantRecordIdQueryVariables
>;
export const InterviewedApplicantsByUserIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InterviewedApplicantsByUserId" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "interviewedApplicantsByUserId" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewStatus" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantFirstName" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantLastName" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InterviewedApplicantsByUserIdQuery,
  InterviewedApplicantsByUserIdQueryVariables
>;
export const InterviewedPairingsByUserIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InterviewedPairingsByUserId" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "interviewedPairingsByUserId" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewedGroupId" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewGroupStatus" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "groupMembers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      { kind: "Field", name: { kind: "Name", value: "role" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "position" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "isArchived" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InterviewedPairingsByUserIdQuery,
  InterviewedPairingsByUserIdQueryVariables
>;
export const InterviewersByGroupIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InterviewersByGroupId" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "groupId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "interviewersByGroupId" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "groupId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "groupId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "role" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                { kind: "Field", name: { kind: "Name", value: "isArchived" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  InterviewersByGroupIdQuery,
  InterviewersByGroupIdQueryVariables
>;
export const IsAuthorizedByRoleDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "IsAuthorizedByRole" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "accessToken" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "roles" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "Role" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "isAuthorizedByRole" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "accessToken" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "accessToken" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "roles" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "roles" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  IsAuthorizedByRoleQuery,
  IsAuthorizedByRoleQueryVariables
>;
export const LoginDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "Login" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "email" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "password" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "login" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "email" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "email" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "password" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "password" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "role" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                { kind: "Field", name: { kind: "Name", value: "isArchived" } },
                { kind: "Field", name: { kind: "Name", value: "accessToken" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<LoginMutation, LoginMutationVariables>;
export const LoginWithGoogleDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "LoginWithGoogle" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "idToken" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "loginWithGoogle" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "idToken" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "idToken" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "role" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                { kind: "Field", name: { kind: "Name", value: "isArchived" } },
                { kind: "Field", name: { kind: "Name", value: "accessToken" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "refreshToken" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  LoginWithGoogleMutation,
  LoginWithGoogleMutationVariables
>;
export const LogoutDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "Logout" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "logout" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<LogoutMutation, LogoutMutationVariables>;
export const MembersDashboardDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "MembersDashboard" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "pageNumber" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "resultsPerPage" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "membersDashboard" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "pageNumber" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "pageNumber" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "resultsPerPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "resultsPerPage" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "role" } },
                { kind: "Field", name: { kind: "Name", value: "team" } },
                { kind: "Field", name: { kind: "Name", value: "joined" } },
                { kind: "Field", name: { kind: "Name", value: "isArchived" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  MembersDashboardQuery,
  MembersDashboardQueryVariables
>;
export const MembersDashboardCountDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "MembersDashboardCount" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "membersDashboardCount" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  MembersDashboardCountQuery,
  MembersDashboardCountQueryVariables
>;
export const MembersDashboardSidePanelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "MembersDashboardSidePanel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "membersDashboardSidePanel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "role" } },
                { kind: "Field", name: { kind: "Name", value: "team" } },
                { kind: "Field", name: { kind: "Name", value: "joined" } },
                { kind: "Field", name: { kind: "Name", value: "isArchived" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "pastTeams" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "team" } },
                      { kind: "Field", name: { kind: "Name", value: "role" } },
                      { kind: "Field", name: { kind: "Name", value: "term" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  MembersDashboardSidePanelQuery,
  MembersDashboardSidePanelQueryVariables
>;
export const PositionsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Positions" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "isArchived" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "positions" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "isArchived" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "isArchived" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "isArchived" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PositionsQuery, PositionsQueryVariables>;
export const ProjectsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Projects" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "isArchived" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "projects" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "isArchived" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "isArchived" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "projectName" } },
                { kind: "Field", name: { kind: "Name", value: "isArchived" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ProjectsQuery, ProjectsQueryVariables>;
export const ReassignInterviewerDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ReassignInterviewer" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "oldInterviewerId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "newInterviewerId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reassignInterviewer" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "oldInterviewerId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "oldInterviewerId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "newInterviewerId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "newInterviewerId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewedApplicantRecordId" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewerId" },
                },
                { kind: "Field", name: { kind: "Name", value: "groupId" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReassignInterviewerMutation,
  ReassignInterviewerMutationVariables
>;
export const ReassignReviewerDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ReassignReviewer" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "oldReviewerId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "newReviewerId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reassignReviewer" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "oldReviewerId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "oldReviewerId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "newReviewerId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "newReviewerId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
                { kind: "Field", name: { kind: "Name", value: "reviewerId" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReassignReviewerMutation,
  ReassignReviewerMutationVariables
>;
export const RefreshDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "Refresh" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "refreshToken" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "refresh" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "refreshToken" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "refreshToken" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RefreshMutation, RefreshMutationVariables>;
export const ReportInterviewConflictDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ReportInterviewConflict" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "interviewedApplicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "interviewerId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "interviewHasConflict" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "InterviewConflict" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reportInterviewConflict" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "interviewedApplicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "interviewedApplicantRecordId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "interviewerId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "interviewerId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "interviewHasConflict" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "interviewHasConflict" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReportInterviewConflictMutation,
  ReportInterviewConflictMutationVariables
>;
export const ReportReviewConflictDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ReportReviewConflict" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "reviewerId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reportReviewConflict" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "reviewerId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "reviewerId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
                { kind: "Field", name: { kind: "Name", value: "reviewerId" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "score" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "reviewerHasConflict" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReportReviewConflictMutation,
  ReportReviewConflictMutationVariables
>;
export const ReviewDashboardDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ReviewDashboard" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "pageNumber" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "resultsPerPage" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sortBy" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "ReviewDashboardSortBy" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sortAscending" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filters" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "ReviewDashboardFilters" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "view" } },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "DashboardView" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reviewDashboard" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "pageNumber" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "pageNumber" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "resultsPerPage" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "resultsPerPage" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "sortBy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "sortBy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "sortAscending" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "sortAscending" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filters" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filters" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "view" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "view" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "timesApplied" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicationStatus" },
                },
                { kind: "Field", name: { kind: "Name", value: "choice" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "reviewers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "userInfo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "email" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "position" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "role" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "isArchived" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "reviewerHasConflict" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "totalScore" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "isApplicantFlagged" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "hasRoleConflict" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReviewDashboardQuery,
  ReviewDashboardQueryVariables
>;
export const ReviewDashboardApplicantRecordIdsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ReviewDashboardApplicantRecordIds" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sortBy" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "ReviewDashboardSortBy" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sortAscending" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filters" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "ReviewDashboardFilters" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reviewDashboardApplicantRecordIds" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "sortBy" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "sortBy" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "sortAscending" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "sortAscending" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "filters" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filters" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReviewDashboardApplicantRecordIdsQuery,
  ReviewDashboardApplicantRecordIdsQueryVariables
>;
export const ReviewDashboardCsvDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ReviewDashboardCSV" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reviewDashboardCSV" },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReviewDashboardCsvQuery,
  ReviewDashboardCsvQueryVariables
>;
export const ReviewDashboardCountsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ReviewDashboardCounts" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filters" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "ReviewDashboardFilters" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reviewDashboardCounts" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "filters" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "filters" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "all" } },
                { kind: "Field", name: { kind: "Name", value: "shortlisted" } },
                { kind: "Field", name: { kind: "Name", value: "conflicts" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReviewDashboardCountsQuery,
  ReviewDashboardCountsQueryVariables
>;
export const ReviewDashboardSidePanelDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ReviewDashboardSidePanel" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reviewDashboardSidePanel" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                { kind: "Field", name: { kind: "Name", value: "program" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "academicYear" },
                },
                { kind: "Field", name: { kind: "Name", value: "resumeUrl" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicationStatus" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "skillCategory" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "shortlistedForInterview" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "isApplicantFlagged" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "hasRoleConflict" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "reviewDetails" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "reviewStatus" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "reviewer" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "review" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "passionFSG" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "teamPlayer" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "desireToLearn" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "skill" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "skillCategory" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "comments" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReviewDashboardSidePanelQuery,
  ReviewDashboardSidePanelQueryVariables
>;
export const ReviewedApplicantRecordsByApplicantRecordIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: {
        kind: "Name",
        value: "ReviewedApplicantRecordsByApplicantRecordId",
      },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: {
              kind: "Name",
              value: "reviewedApplicantRecordsByApplicantRecordId",
            },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantRecord" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "position" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "combinedReviewScore" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "reviewedApplicantRecords" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "reviewer" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "email" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "role" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "position" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "isArchived" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: {
                          kind: "Name",
                          value: "reviewedApplicantRecord",
                        },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "review" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "passionFSG" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "teamPlayer" },
                                  },
                                  {
                                    kind: "Field",
                                    name: {
                                      kind: "Name",
                                      value: "desireToLearn",
                                    },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "skill" },
                                  },
                                  {
                                    kind: "Field",
                                    name: {
                                      kind: "Name",
                                      value: "skillCategory",
                                    },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "comments" },
                                  },
                                ],
                              },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "status" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "score" },
                            },
                            {
                              kind: "Field",
                              name: {
                                kind: "Name",
                                value: "reviewerHasConflict",
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReviewedApplicantRecordsByApplicantRecordIdQuery,
  ReviewedApplicantRecordsByApplicantRecordIdQueryVariables
>;
export const ReviewedApplicantsByUserIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ReviewedApplicantsByUserId" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "reviewedApplicantsByUserId" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "reviewStatus" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantFirstName" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantLastName" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ReviewedApplicantsByUserIdQuery,
  ReviewedApplicantsByUserIdQueryVariables
>;
export const SendOfferEmailsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SendOfferEmails" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ids" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ID" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sendOfferEmails" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "ids" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ids" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "sent" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "failed" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "to" } },
                      { kind: "Field", name: { kind: "Name", value: "error" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SendOfferEmailsMutation,
  SendOfferEmailsMutationVariables
>;
export const SendRejectionEmailsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SendRejectionEmails" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "ids" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "ID" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "sendRejectionEmails" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "ids" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "ids" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "sent" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "failed" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "to" } },
                      { kind: "Field", name: { kind: "Name", value: "error" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SendRejectionEmailsMutation,
  SendRejectionEmailsMutationVariables
>;
export const SubmitInterviewScoresDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SubmitInterviewScores" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "interviewedApplicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "interviewJson" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "InterviewInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "submitInterviewScores" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "interviewedApplicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "interviewedApplicantRecordId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "interviewJson" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "interviewJson" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "score" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "interviewJson" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "passionFSG" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "teamPlayer" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "desireToLearn" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "skill" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "skillCategory" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "comments" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SubmitInterviewScoresMutation,
  SubmitInterviewScoresMutationVariables
>;
export const TeamsDashboardDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TeamsDashboard" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "isArchived" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "teamsDashboard" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "isArchived" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "isArchived" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "projectName" } },
                { kind: "Field", name: { kind: "Name", value: "isArchived" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "members" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "role" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "joined" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "termsOnProject" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "isArchived" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TeamsDashboardQuery, TeamsDashboardQueryVariables>;
export const UpdateAdminCommentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateAdminComment" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "adminComment" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "UpdateAdminCommentDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateAdminComment" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "adminComment" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "adminComment" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "userId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
                { kind: "Field", name: { kind: "Name", value: "comment" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateAdminCommentMutation,
  UpdateAdminCommentMutationVariables
>;
export const UpdateApplicantRecordIsApplicantFlaggedDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateApplicantRecordIsApplicantFlagged" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "flagValue" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "Boolean" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: {
              kind: "Name",
              value: "updateApplicantRecordIsApplicantFlagged",
            },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "flagValue" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "flagValue" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "isApplicantFlagged" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateApplicantRecordIsApplicantFlaggedMutation,
  UpdateApplicantRecordIsApplicantFlaggedMutationVariables
>;
export const UpdateApplicantRecordShortlistedForInterviewDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: {
        kind: "Name",
        value: "UpdateApplicantRecordShortlistedForInterview",
      },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "shortlistedValue" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "Boolean" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: {
              kind: "Name",
              value: "updateApplicantRecordShortlistedForInterview",
            },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "shortlistedValue" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "shortlistedValue" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "isShortlistedForInterview" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateApplicantRecordShortlistedForInterviewMutation,
  UpdateApplicantRecordShortlistedForInterviewMutationVariables
>;
export const UpdateApplicantRecordStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateApplicantRecordStatus" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "status" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ApplicationStatus" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateApplicantRecordStatus" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "status" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "status" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateApplicantRecordStatusMutation,
  UpdateApplicantRecordStatusMutationVariables
>;
export const UpdateInterviewGroupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateInterviewGroup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "groupId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "interviewGroup" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "UpdateInterviewGroupDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateInterviewGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "groupId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "groupId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "interviewGroup" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "interviewGroup" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "schedulingLink" },
                },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateInterviewGroupMutation,
  UpdateInterviewGroupMutationVariables
>;
export const UpdateInterviewGroupSchedulingLinkDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateInterviewGroupSchedulingLink" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "groupId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "schedulingLink" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateInterviewGroupSchedulingLink" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "groupId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "groupId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "schedulingLink" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "schedulingLink" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "schedulingLink" },
                },
                { kind: "Field", name: { kind: "Name", value: "status" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateInterviewGroupSchedulingLinkMutation,
  UpdateInterviewGroupSchedulingLinkMutationVariables
>;
export const UpdateReviewedApplicantRecordDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateReviewedApplicantRecord" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "applicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "reviewerId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "reviewedApplicantRecord" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "UpdateReviewedApplicantRecordDTO" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateReviewedApplicantRecord" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "applicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "reviewerId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "reviewerId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "reviewedApplicantRecord" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "reviewedApplicantRecord" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "applicantRecordId" },
                },
                { kind: "Field", name: { kind: "Name", value: "reviewerId" } },
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "score" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "reviewerHasConflict" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateReviewedApplicantRecordMutation,
  UpdateReviewedApplicantRecordMutationVariables
>;
export const UploadInterviewNotesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UploadInterviewNotes" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "interviewedApplicantRecordId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "file" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "Upload" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "uploadInterviewNotes" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "interviewedApplicantRecordId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "interviewedApplicantRecordId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "file" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "file" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "fileId" } },
                { kind: "Field", name: { kind: "Name", value: "fileName" } },
                { kind: "Field", name: { kind: "Name", value: "signedUrl" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UploadInterviewNotesMutation,
  UploadInterviewNotesMutationVariables
>;
export const UsersByPositionDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "UsersByPosition" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "position" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "usersByPosition" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "position" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "position" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "id" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "role" } },
                { kind: "Field", name: { kind: "Name", value: "position" } },
                { kind: "Field", name: { kind: "Name", value: "isArchived" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UsersByPositionQuery,
  UsersByPositionQueryVariables
>;
