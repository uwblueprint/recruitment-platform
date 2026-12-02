/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never;
    };
import type * as Types from "./types";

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
    status: Types.ApplicationStatus;
    term: string;
    timesApplied: string;
    roleSpecificQuestions: Array<{ question: string; answer: string }>;
    shortAnswerQuestions: Array<{ question: string; answer: string }>;
  };
};

export type BulkUpdateApplicantRecordsStatusMutationVariables = Exact<{
  ids: Array<string | number> | string | number;
  status: Types.ApplicationStatus;
}>;

export type BulkUpdateApplicantRecordsStatusMutation = {
  bulkUpdateApplicantRecordsStatus: Array<{
    id: string;
    status: Types.ApplicationStatus;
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
  adminComment: Types.CreateAdminCommentDto;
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
    status: Types.ApplicationStatus;
    term: string;
    timesApplied: string;
    roleSpecificQuestions: Array<{ question: string; answer: string }>;
    shortAnswerQuestions: Array<{ question: string; answer: string }>;
  };
};

export type InterviewDashboardQueryVariables = Exact<{
  pageNumber: number;
  resultsPerPage: number;
  sortBy?: Types.InterviewDashboardSortBy | null | undefined;
  view?: Types.DashboardView | null | undefined;
  sortAscending?: boolean | null | undefined;
  filters?: Types.InterviewDashboardFilters | null | undefined;
}>;

export type InterviewDashboardQuery = {
  interviewDashboard: Array<{
    applicantRecordId: string;
    firstName: string;
    lastName: string;
    position: string;
    applicationStatus: Types.ApplicationStatus;
    isApplicantFlagged: boolean;
    hasRoleConflict: boolean;
    interviewScore: number | null;
    interviewers: Array<{
      interviewHasConflict: Types.InterviewConflict | null;
      userInfo: { id: string; firstName: string; lastName: string };
    }>;
  }>;
};

export type InterviewDashboardCountsQueryVariables = Exact<{
  filters?: Types.InterviewDashboardFilters | null | undefined;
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
    applicationStatus: Types.ApplicationStatus;
    skillCategory: Types.SkillCategory | null;
    isApplicantFlagged: boolean;
    hasRoleConflict: boolean;
    isShortlistedForOffer: boolean;
    interviewStatus: Types.InterviewStatus | null;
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
    status: Types.InterviewGroupStatus;
  };
};

export type InterviewInvitesQueryVariables = Exact<{
  pageNumber: number;
  resultsPerPage: number;
  status?:
    | Array<Types.InterviewGroupStatus>
    | Types.InterviewGroupStatus
    | null
    | undefined;
  filters?: Types.InterviewInvitesFilters | null | undefined;
}>;

export type InterviewInvitesQuery = {
  interviewInvites: Array<{
    id: string;
    position: string;
    schedulingLink: string | null;
    status: Types.InterviewGroupStatus;
    interviewers: Array<{ id: string; firstName: string; lastName: string }>;
    interviewees: Array<{
      firstName: string;
      lastName: string;
      position: string;
    }>;
  }>;
};

export type InterviewInvitesCountsQueryVariables = Exact<{
  filters?: Types.InterviewInvitesFilters | null | undefined;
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
        role: Types.Role;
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
          skillCategory: Types.SkillCategory | null;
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
    status: Types.InterviewStatus;
    interviewNotesId: string | null;
    interviewJson: {
      passionFSG: number | null;
      teamPlayer: number | null;
      desireToLearn: number | null;
      skill: number | null;
      skillCategory: Types.SkillCategory | null;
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
    interviewStatus: Types.InterviewStatus;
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
    interviewGroupStatus: Types.InterviewGroupStatus;
    groupMembers: Array<{
      id: string;
      firstName: string;
      lastName: string;
      email: string;
      role: Types.Role;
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
    role: Types.Role;
    position: string | null;
    isArchived: boolean;
  }>;
};

export type IsAuthorizedByRoleQueryVariables = Exact<{
  accessToken: string;
  roles: Array<Types.Role> | Types.Role;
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
    role: Types.Role;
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
    role: Types.Role;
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
  interviewHasConflict: Types.InterviewConflict;
}>;

export type ReportInterviewConflictMutation = {
  reportInterviewConflict: { id: string; status: Types.InterviewStatus };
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
  sortBy?: Types.ReviewDashboardSortBy | null | undefined;
  sortAscending?: boolean | null | undefined;
  filters?: Types.ReviewDashboardFilters | null | undefined;
  view?: Types.DashboardView | null | undefined;
}>;

export type ReviewDashboardQuery = {
  reviewDashboard: Array<{
    applicantRecordId: string;
    firstName: string;
    lastName: string;
    position: string;
    timesApplied: string;
    applicationStatus: Types.ApplicationStatus;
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
        role: Types.Role;
        isArchived: boolean;
      };
    }>;
  }>;
};

export type ReviewDashboardApplicantRecordIdsQueryVariables = Exact<{
  sortBy?: Types.ReviewDashboardSortBy | null | undefined;
  sortAscending?: boolean | null | undefined;
  filters?: Types.ReviewDashboardFilters | null | undefined;
}>;

export type ReviewDashboardApplicantRecordIdsQuery = {
  reviewDashboardApplicantRecordIds: Array<string>;
};

export type ReviewDashboardCsvQueryVariables = Exact<{ [key: string]: never }>;

export type ReviewDashboardCsvQuery = { reviewDashboardCSV: string };

export type ReviewDashboardCountsQueryVariables = Exact<{
  filters?: Types.ReviewDashboardFilters | null | undefined;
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
    applicationStatus: Types.ApplicationStatus;
    skillCategory: Types.SkillCategory | null;
    shortlistedForInterview: boolean;
    isApplicantFlagged: boolean;
    hasRoleConflict: boolean;
    reviewDetails: Array<{
      reviewStatus: Types.ReviewStatus;
      reviewer: { id: string; firstName: string; lastName: string };
      review: {
        passionFSG: number | null;
        teamPlayer: number | null;
        desireToLearn: number | null;
        skill: number | null;
        skillCategory: Types.SkillCategory | null;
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
        role: Types.Role;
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
          skillCategory: Types.SkillCategory | null;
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
    reviewStatus: Types.ReviewStatus;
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
  interviewJson: Types.InterviewInput;
}>;

export type SubmitInterviewScoresMutation = {
  submitInterviewScores: {
    id: string;
    score: number | null;
    status: Types.InterviewStatus;
    interviewJson: {
      passionFSG: number | null;
      teamPlayer: number | null;
      desireToLearn: number | null;
      skill: number | null;
      skillCategory: Types.SkillCategory | null;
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
  adminComment: Types.UpdateAdminCommentDto;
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
  status: Types.ApplicationStatus;
}>;

export type UpdateApplicantRecordStatusMutation = {
  updateApplicantRecordStatus: { id: string; status: Types.ApplicationStatus };
};

export type UpdateInterviewGroupMutationVariables = Exact<{
  groupId: string | number;
  interviewGroup: Types.UpdateInterviewGroupDto;
}>;

export type UpdateInterviewGroupMutation = {
  updateInterviewGroup: {
    id: string;
    schedulingLink: string | null;
    status: Types.InterviewGroupStatus;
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
    status: Types.InterviewGroupStatus;
  };
};

export type UpdateReviewedApplicantRecordMutationVariables = Exact<{
  applicantRecordId: string | number;
  reviewerId: string | number;
  reviewedApplicantRecord: Types.UpdateReviewedApplicantRecordDto;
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
    role: Types.Role;
    position: string | null;
    isArchived: boolean;
  } | null>;
};
