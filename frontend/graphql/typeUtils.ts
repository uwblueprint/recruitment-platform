import type * as Operations from "./__generated__/operation-types";
import type * as Schema from "./__generated__/types";

export { InterviewUnmatchedApplicantsDocument } from "./__generated__/graphql";
export type {
  InterviewUnmatchedApplicantsQuery,
  InterviewUnmatchedApplicantsQueryVariables,
} from "./__generated__/operation-types";
export type InterviewUnmatchedApplicantsResult = ArrayElement<
  OperationField<
    Operations.InterviewUnmatchedApplicantsQuery,
    "interviewUnmatchedApplicants"
  >
>;

/**
 * Re-export schema enums from the generated GraphQL type artifact.
 *
 * Frontend code should import enum values from this file instead of importing
 * from generated files directly. That keeps Codegen file structure isolated
 * behind a stable wrapper.
 */
export {
  ApplicationStatus,
  DashboardView,
  Enum,
  InterviewConflict,
  InterviewDashboardSortBy,
  InterviewGroupStatus,
  InterviewStatus,
  ReviewDashboardSortBy,
  ReviewStatus,
  Role,
  SimpleEntityEnum,
  SkillCategory,
} from "./__generated__/types";

type WithoutTypename<T> = Omit<T, "__typename">;
type ArrayElement<T> = T extends readonly (infer Item)[] ? Item : never;
type OperationField<TOperation, TField extends keyof TOperation> = NonNullable<
  TOperation[TField]
>;

/**
 * Clean DTO aliases for generated GraphQL object types.
 *
 * These preserve the schema's `DTO` naming convention and hide generated names
 * such as `AuthDto` and `Scalars["String"]["output"]` from application code.
 * Prefer operation-specific aliases below when typing data returned by a query
 * or mutation.
 */
export type AdminCommentDTO = WithoutTypename<Schema.AdminCommentDto>;
export type ApplicantRecordDTO = WithoutTypename<Schema.ApplicantRecordDto>;
export type ApplicationDTO = WithoutTypename<Schema.ApplicationDto>;
export type AuthDTO = WithoutTypename<Schema.AuthDto>;
export type EntityRequestDTO = Schema.EntityRequestDto;
export type EntityResponseDTO = WithoutTypename<Schema.EntityResponseDto>;
export type InterviewDTO = WithoutTypename<Schema.Interview>;
export type InterviewDelegationDTO =
  WithoutTypename<Schema.InterviewDelegationDto>;
export type InterviewGroupDTO = WithoutTypename<Schema.InterviewGroupDto>;
export type InterviewInviteeDTO = WithoutTypename<Schema.InterviewInviteeDto>;
export type InterviewInviteDTO = WithoutTypename<Schema.InterviewInviteDto>;
export type InterviewPairingsDTO = WithoutTypename<Schema.InterviewPairingsDto>;
export type InterviewedApplicantRecordDTO =
  WithoutTypename<Schema.InterviewedApplicantRecord>;
export type InterviewedApplicantsDTO =
  WithoutTypename<Schema.InterviewedApplicantsDto>;
export type ReviewDTO = WithoutTypename<Schema.Review>;
export type ReviewDashboardRowDTO =
  WithoutTypename<Schema.ReviewDashboardRowDto>;
export type ReviewDashboardReviewerDTO =
  WithoutTypename<Schema.ReviewDashboardReviewerDto>;
export type ReviewDashboardSidePanelDTO =
  WithoutTypename<Schema.ReviewDashboardSidePanelDto>;
export type ReviewDashboardReviewDetailsDTO =
  WithoutTypename<Schema.ReviewDashboardReviewDetails>;
export type ReviewDetailsDTO = ReviewDashboardReviewDetailsDTO;
export type ReviewedApplicantRecordDTO =
  WithoutTypename<Schema.ReviewedApplicantRecordDto>;
export type ReviewedApplicantsDTO =
  WithoutTypename<Schema.ReviewedApplicantsDto>;
export type ShortAnswerQuestionDTO =
  WithoutTypename<Schema.ShortAnswerQuestion>;
export type SimpleEntityRequestDTO = Schema.SimpleEntityRequestDto;
export type SimpleEntityResponseDTO =
  WithoutTypename<Schema.SimpleEntityResponseDto>;
export type UserDTO = WithoutTypename<Schema.UserDto>;
export type ReviewDashboardReviewDetails =
  WithoutTypename<Schema.ReviewDashboardReviewDetails>;
export type ReviewDashboardFilters = Schema.ReviewDashboardFilters;
export type InterviewDashboardFilters = Schema.InterviewDashboardFilters;
export type MembersDashboardFilters = Schema.MembersDashboardFilters;

/**
 * Clean aliases for generated GraphQL input types.
 */
export type CreateInterviewDelegationDTO = Schema.CreateInterviewDelegationDto;
export type UpdateInterviewDelegationDTO = Schema.UpdateInterviewDelegationDto;
export type CreateAdminCommentDTO = Schema.CreateAdminCommentDto;
export type CreateInterviewGroupDTO = Schema.CreateInterviewGroupDto;
export type CreateInterviewedApplicantRecordDTO =
  Schema.CreateInterviewedApplicantRecordDto;
export type CreateReviewedApplicantRecordDTO =
  Schema.CreateReviewedApplicantRecordDto;
export type CreateUserDTO = Schema.CreateUserDto;
export type InterviewInput = Schema.InterviewInput;
export type RegisterUserDTO = Schema.RegisterUserDto;
export type ReviewInput = Schema.ReviewInput;
export type UpdateAdminCommentDTO = Schema.UpdateAdminCommentDto;
export type UpdateInterviewGroupDTO = Schema.UpdateInterviewGroupDto;
export type UpdateInterviewedApplicantRecordDTO =
  Schema.UpdateInterviewedApplicantRecordDto;
export type UpdateReviewedApplicantRecordDTO =
  Schema.UpdateReviewedApplicantRecordDto;
export type UpdateUserDTO = Schema.UpdateUserDto;

/**
 * Re-export typed GraphQL documents from the client preset artifact.
 *
 * Import documents from this file instead of `__generated__/graphql` directly.
 */
export {
  AdminCommentsByApplicantRecordIdDocument,
  CreateAdminCommentDocument,
  UpdateAdminCommentDocument,
  DeleteAdminCommentByIdDocument,
  ApplicationDocument,
  InterviewDashboardSidePanelDocument,
  BulkUpdateApplicantRecordsStatusDocument,
  SendOfferEmailsDocument,
  SendRejectionEmailsDocument,
  InterviewedApplicantsByUserIdDocument,
  InterviewedPairingsByUserIdDocument,
  InterviewDashboardDocument,
  InterviewDashboardCountsDocument,
  InterviewedApplicantRecordByApplicantRecordIdDocument,
  InterviewersByGroupIdDocument,
  InterviewGroupDocument,
  InterviewInvitesDocument,
  InterviewNotesDocument,
  IsAuthorizedByRoleDocument,
  LoginWithGoogleDocument,
  ReassignInterviewerDocument,
  ReassignReviewerDocument,
  RefreshDocument,
  ReportInterviewConflictDocument,
  ReportReviewConflictDocument,
  ReviewedApplicantRecordsByApplicantRecordIdDocument,
  ReviewDashboardApplicantRecordIdsDocument,
  ReviewDashboardDocument,
  ReviewDashboardCountsDocument,
  ReviewDashboardCsvDocument,
  ReviewDashboardSidePanelDocument,
  DashboardFilterOptionsDocument,
  DepartmentsDocument,
  UpdateApplicantRecordStatusDocument,
  SubmitInterviewScoresDocument,
  UpdateInterviewGroupDocument,
  UpdateInterviewGroupSchedulingLinkDocument,
  LogoutDocument,
  ReviewedApplicantsByUserIdDocument,
  UsersByPositionDocument,
  PositionsDocument,
  ProjectsDocument,
  UploadInterviewNotesDocument,
  UpdateApplicantRecordIsApplicantFlaggedDocument,
  UpdateApplicantRecordShortlistedForInterviewDocument,
} from "./__generated__/graphql";

export type {
  AdminCommentsByApplicantRecordIdQuery,
  AdminCommentsByApplicantRecordIdQueryVariables,
  CreateAdminCommentMutation,
  CreateAdminCommentMutationVariables,
  UpdateAdminCommentMutation,
  UpdateAdminCommentMutationVariables,
  DeleteAdminCommentByIdMutation,
  DeleteAdminCommentByIdMutationVariables,
  DeleteUserByIdMutation,
  DeleteUserByIdMutationVariables,
  ApplicationQuery,
  ApplicationQueryVariables,
  BulkUpdateApplicantRecordsStatusMutation,
  SendOfferEmailsMutation,
  SendOfferEmailsMutationVariables,
  SendRejectionEmailsMutation,
  SendRejectionEmailsMutationVariables,
  BulkUpdateApplicantRecordsStatusMutationVariables,
  InterviewGroupQuery,
  InterviewGroupQueryVariables,
  InterviewInvitesQuery,
  InterviewInvitesQueryVariables,
  InterviewedApplicantRecordByApplicantRecordIdQuery,
  InterviewedApplicantRecordByApplicantRecordIdQueryVariables,
  InterviewedApplicantsByUserIdQuery,
  InterviewedApplicantsByUserIdQueryVariables,
  InterviewedPairingsByUserIdQuery,
  InterviewedPairingsByUserIdQueryVariables,
  InterviewDashboardQuery,
  InterviewDashboardCountsQuery,
  InterviewDashboardCountsQueryVariables,
  InterviewDashboardQueryVariables,
  InterviewDashboardSidePanelQuery,
  InterviewDashboardSidePanelQueryVariables,
  InterviewersByGroupIdQuery,
  InterviewersByGroupIdQueryVariables,
  InterviewNotesQuery,
  InterviewNotesQueryVariables,
  IsAuthorizedByRoleQuery,
  IsAuthorizedByRoleQueryVariables,
  LoginMutation,
  LoginMutationVariables,
  LoginWithGoogleMutation,
  LoginWithGoogleMutationVariables,
  LogoutMutation,
  LogoutMutationVariables,
  ReassignInterviewerMutation,
  ReassignInterviewerMutationVariables,
  ReassignReviewerMutation,
  ReassignReviewerMutationVariables,
  RefreshMutation,
  RefreshMutationVariables,
  ReportInterviewConflictMutation,
  ReportInterviewConflictMutationVariables,
  ReportReviewConflictMutation,
  ReportReviewConflictMutationVariables,
  ReviewedApplicantRecordsByApplicantRecordIdQuery,
  ReviewedApplicantRecordsByApplicantRecordIdQueryVariables,
  ReviewDashboardApplicantRecordIdsQuery,
  ReviewDashboardApplicantRecordIdsQueryVariables,
  ReviewDashboardQuery,
  ReviewDashboardCountsQuery,
  ReviewDashboardCountsQueryVariables,
  ReviewDashboardCsvQuery,
  ReviewDashboardCsvQueryVariables,
  ReviewDashboardQueryVariables,
  ReviewDashboardSidePanelQuery,
  ReviewDashboardSidePanelQueryVariables,
  DashboardFilterOptionsQuery,
  DashboardFilterOptionsQueryVariables,
  DepartmentsQuery,
  DepartmentsQueryVariables,
  UpdateApplicantRecordStatusMutation,
  UpdateApplicantRecordStatusMutationVariables,
  SubmitInterviewScoresMutation,
  SubmitInterviewScoresMutationVariables,
  UpdateInterviewGroupMutation,
  UpdateInterviewGroupMutationVariables,
  UpdateInterviewGroupSchedulingLinkMutation,
  UpdateInterviewGroupSchedulingLinkMutationVariables,
  ReviewedApplicantsByUserIdQuery,
  ReviewedApplicantsByUserIdQueryVariables,
  UsersByPositionQuery,
  PositionsQuery,
  PositionsQueryVariables,
  ProjectsQuery,
  ProjectsQueryVariables,
  UsersByPositionQueryVariables,
  UploadInterviewNotesMutation,
  UploadInterviewNotesMutationVariables,
  UpdateApplicantRecordIsApplicantFlaggedMutation,
  UpdateApplicantRecordIsApplicantFlaggedMutationVariables,
  UpdateApplicantRecordShortlistedForInterviewMutation,
  UpdateApplicantRecordShortlistedForInterviewMutationVariables,
} from "./__generated__/operation-types";

/**
 * Operation payload aliases for common API client and UI usage.
 *
 * These aliases are derived from generated operation result types, so they stay
 * aligned with the exact fields selected by frontend operations.
 */
export type LoginResult = OperationField<Operations.LoginMutation, "login">;
export type LoginWithGoogleResult = OperationField<
  Operations.LoginWithGoogleMutation,
  "loginWithGoogle"
>;
export type RefreshResult = OperationField<
  Operations.RefreshMutation,
  "refresh"
>;
export type InterviewGroupResult = OperationField<
  Operations.InterviewGroupQuery,
  "interviewGroup"
>;
export type InterviewedApplicantResult = ArrayElement<
  OperationField<
    Operations.InterviewedApplicantsByUserIdQuery,
    "interviewedApplicantsByUserId"
  >
>;
export type InterviewDashboardResult = ArrayElement<
  OperationField<Operations.InterviewDashboardQuery, "interviewDashboard">
>;
export type InterviewDashboardSidePanelResult = OperationField<
  Operations.InterviewDashboardSidePanelQuery,
  "interviewDashboardSidePanel"
>;

export type UpdateApplicantRecordIsApplicantFlaggedResult = OperationField<
  Operations.UpdateApplicantRecordIsApplicantFlaggedMutation,
  "updateApplicantRecordIsApplicantFlagged"
>;
export type InterviewerResult = ArrayElement<
  OperationField<Operations.InterviewersByGroupIdQuery, "interviewersByGroupId">
>;
export type InterviewPairingResult = ArrayElement<
  OperationField<
    Operations.InterviewedPairingsByUserIdQuery,
    "interviewedPairingsByUserId"
  >
>;
export type InterviewGroupMemberResult = ArrayElement<
  InterviewPairingResult["groupMembers"]
>;
export type UpdateInterviewGroupResult = OperationField<
  Operations.UpdateInterviewGroupMutation,
  "updateInterviewGroup"
>;
export type UpdateInterviewGroupSchedulingLinkResult = OperationField<
  Operations.UpdateInterviewGroupSchedulingLinkMutation,
  "updateInterviewGroupSchedulingLink"
>;
export type ApplicationResult = OperationField<
  Operations.ApplicationQuery,
  "application"
>;
export type ReviewConflictReportResult = OperationField<
  Operations.ReportReviewConflictMutation,
  "reportReviewConflict"
>;
export type InterviewedApplicantRecordResult = OperationField<
  Operations.InterviewedApplicantRecordByApplicantRecordIdQuery,
  "interviewedApplicantRecordByApplicantRecordId"
>;
export type SubmitInterviewScoresResult = OperationField<
  Operations.SubmitInterviewScoresMutation,
  "submitInterviewScores"
>;
export type InterviewNotesResult = OperationField<
  Operations.InterviewNotesQuery,
  "interviewNotes"
>;
export type UploadInterviewNotesResult = OperationField<
  Operations.UploadInterviewNotesMutation,
  "uploadInterviewNotes"
>;
export type ApplicantRecordWithReviewersResult = OperationField<
  Operations.ReviewedApplicantRecordsByApplicantRecordIdQuery,
  "reviewedApplicantRecordsByApplicantRecordId"
>;
export type ReviewedApplicantRecordWithReviewerResult = ArrayElement<
  ApplicantRecordWithReviewersResult["reviewedApplicantRecords"]
>;
export type ReportInterviewConflictResult = OperationField<
  Operations.ReportInterviewConflictMutation,
  "reportInterviewConflict"
>;
export type ReviewDashboardResult = ArrayElement<
  OperationField<Operations.ReviewDashboardQuery, "reviewDashboard">
>;
export type ReviewDashboardSidePanelResult = OperationField<
  Operations.ReviewDashboardSidePanelQuery,
  "reviewDashboardSidePanel"
>;
export type ReviewDashboardSidePanelReviewDetail = ArrayElement<
  ReviewDashboardSidePanelResult["reviewDetails"]
>;

export type DashboardFilterOptionsResult = OperationField<
  Operations.DashboardFilterOptionsQuery,
  "dashboardFilterOptions"
>;

export type DepartmentResult = ArrayElement<
  OperationField<Operations.DepartmentsQuery, "departments">
>;

export type ReviewedApplicantResult = ArrayElement<
  OperationField<
    Operations.ReviewedApplicantsByUserIdQuery,
    "reviewedApplicantsByUserId"
  >
>;
export type InterviewedPairingResult = ArrayElement<
  OperationField<
    Operations.InterviewedPairingsByUserIdQuery,
    "interviewedPairingsByUserId"
  >
>;

export type ReassignReviewerResult = OperationField<
  Operations.ReassignReviewerMutation,
  "reassignReviewer"
>;

export type UsersByPositionResult = OperationField<
  Operations.UsersByPositionQuery,
  "usersByPosition"
>;
export type InterviewInviteResult = ArrayElement<
  OperationField<Operations.InterviewInvitesQuery, "interviewInvites">
>;
export type AdminCommentResult = ArrayElement<
  OperationField<
    Operations.AdminCommentsByApplicantRecordIdQuery,
    "adminCommentsByApplicantRecordId"
  >
>;

export { UpdateReviewedApplicantRecordDocument } from "./__generated__/graphql";
export type {
  UpdateReviewedApplicantRecordMutation,
  UpdateReviewedApplicantRecordMutationVariables,
} from "./__generated__/operation-types";

export { InterviewInvitesCountsDocument } from "./__generated__/graphql";

export type { InterviewInvitesCountsQueryVariables } from "./__generated__/operation-types";

export {
  MembersDashboardDocument,
  MembersDashboardCountDocument,
  MembersDashboardFilterOptionsDocument,
} from "./__generated__/graphql";
export type {
  MembersDashboardQuery,
  MembersDashboardQueryVariables,
  MembersDashboardCountQuery,
  MembersDashboardCountQueryVariables,
  MembersDashboardFilterOptionsQuery,
} from "./__generated__/operation-types";
export type MembersDashboardFilterOptionsResult = OperationField<
  Operations.MembersDashboardFilterOptionsQuery,
  "membersDashboardFilterOptions"
>;
export type MembersDashboardResult = ArrayElement<
  OperationField<Operations.MembersDashboardQuery, "membersDashboard">
>;

export { TeamsDashboardDocument } from "./__generated__/graphql";
export type {
  TeamsDashboardQuery,
  TeamsDashboardQueryVariables,
} from "./__generated__/operation-types";

export { ArchiveProjectDocument } from "./__generated__/graphql";
export type {
  ArchiveProjectMutation,
  ArchiveProjectMutationVariables,
} from "./__generated__/operation-types";

export { CreateProjectDocument } from "./__generated__/graphql";
export type {
  CreateProjectMutation,
  CreateProjectMutationVariables,
} from "./__generated__/operation-types";

export { CanReviewApplicantDocument } from "./__generated__/graphql";

export { CanAccessInterviewGroupDocument } from "./__generated__/graphql";

export {
  CanAccessInterviewDocument,
  InterviewApplicationDocument,
  InterviewReviewDetailsDocument,
} from "./__generated__/graphql";

export { MembersDashboardSidePanelDocument } from "./__generated__/graphql";
export type {
  MembersDashboardSidePanelQuery,
  MembersDashboardSidePanelQueryVariables,
} from "./__generated__/operation-types";
export type MembersDashboardSidePanelResult = OperationField<
  Operations.MembersDashboardSidePanelQuery,
  "membersDashboardSidePanel"
>;
