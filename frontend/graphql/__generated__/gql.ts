/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "query AdminCommentsByApplicantRecordId($applicantRecordId: ID!) {\n  adminCommentsByApplicantRecordId(applicantRecordId: $applicantRecordId) {\n    id\n    userId\n    applicantRecordId\n    comment\n    createdAt\n    updatedAt\n  }\n}": typeof types.AdminCommentsByApplicantRecordIdDocument,
    "query Application($applicantRecordId: ID!) {\n  application(applicantRecordId: $applicantRecordId) {\n    id\n    academicOrCoop\n    academicYear\n    email\n    firstName\n    lastName\n    heardFrom\n    locationPreference\n    program\n    pronouns\n    pronounsSpecified\n    resumeUrl\n    roleSpecificQuestions {\n      question\n      answer\n    }\n    shortAnswerQuestions {\n      question\n      answer\n    }\n    status\n    term\n    timesApplied\n  }\n}": typeof types.ApplicationDocument,
    "mutation ArchiveProject($id: ID!) {\n  archiveProject(id: $id) {\n    id\n    projectName\n    isArchived\n  }\n}": typeof types.ArchiveProjectDocument,
    "mutation BulkUpdateApplicantRecordsStatus($ids: [ID!]!, $status: ApplicationStatus!) {\n  bulkUpdateApplicantRecordsStatus(ids: $ids, status: $status) {\n    id\n    status\n  }\n}": typeof types.BulkUpdateApplicantRecordsStatusDocument,
    "query CanAccessInterview($applicantRecordId: ID!) {\n  canAccessInterview(applicantRecordId: $applicantRecordId)\n}": typeof types.CanAccessInterviewDocument,
    "query CanAccessInterviewGroup($groupId: ID!) {\n  canAccessInterviewGroup(groupId: $groupId)\n}": typeof types.CanAccessInterviewGroupDocument,
    "query CanReviewApplicant($applicantRecordId: ID!) {\n  canReviewApplicant(applicantRecordId: $applicantRecordId)\n}": typeof types.CanReviewApplicantDocument,
    "mutation CreateAdminComment($adminComment: CreateAdminCommentDTO!) {\n  createAdminComment(adminComment: $adminComment) {\n    id\n    userId\n    applicantRecordId\n    comment\n    createdAt\n    updatedAt\n  }\n}": typeof types.CreateAdminCommentDocument,
    "mutation CreateProject($projectName: String!) {\n  createProject(projectName: $projectName) {\n    id\n    projectName\n    isArchived\n  }\n}": typeof types.CreateProjectDocument,
    "query DashboardFilterOptions($department: String) {\n  dashboardFilterOptions(department: $department) {\n    positions {\n      value\n      label\n    }\n    applicationStatuses {\n      value\n      label\n    }\n    skillCategories {\n      value\n      label\n    }\n    scoreRanges {\n      value\n      label\n    }\n    years {\n      value\n      label\n    }\n    bookmarked {\n      value\n      label\n    }\n  }\n}": typeof types.DashboardFilterOptionsDocument,
    "mutation DeleteAdminCommentById($id: ID!) {\n  deleteAdminCommentById(id: $id) {\n    id\n  }\n}": typeof types.DeleteAdminCommentByIdDocument,
    "mutation DeleteUserById($id: ID!) {\n  deleteUserById(id: $id)\n}": typeof types.DeleteUserByIdDocument,
    "query Departments {\n  departments {\n    slug\n    name\n  }\n}": typeof types.DepartmentsDocument,
    "query InterviewApplication($applicantRecordId: ID!) {\n  interviewApplication(applicantRecordId: $applicantRecordId) {\n    id\n    academicOrCoop\n    academicYear\n    email\n    firstName\n    lastName\n    heardFrom\n    locationPreference\n    program\n    pronouns\n    pronounsSpecified\n    resumeUrl\n    roleSpecificQuestions {\n      question\n      answer\n    }\n    shortAnswerQuestions {\n      question\n      answer\n    }\n    status\n    term\n    timesApplied\n  }\n}": typeof types.InterviewApplicationDocument,
    "query InterviewDashboard($pageNumber: Int!, $resultsPerPage: Int!, $sortBy: InterviewDashboardSortBy, $view: DashboardView, $sortAscending: Boolean, $filters: InterviewDashboardFilters) {\n  interviewDashboard(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    sortBy: $sortBy\n    view: $view\n    sortAscending: $sortAscending\n    filters: $filters\n  ) {\n    applicantRecordId\n    firstName\n    lastName\n    position\n    applicationStatus\n    isApplicantFlagged\n    hasRoleConflict\n    interviewers {\n      userInfo {\n        id\n        firstName\n        lastName\n      }\n      interviewHasConflict\n    }\n    interviewScore\n  }\n}": typeof types.InterviewDashboardDocument,
    "query InterviewDashboardCounts($filters: InterviewDashboardFilters) {\n  interviewDashboardCounts(filters: $filters) {\n    all\n    shortlisted\n    conflicts\n  }\n}": typeof types.InterviewDashboardCountsDocument,
    "query InterviewDashboardSidePanel($applicantRecordId: ID!) {\n  interviewDashboardSidePanel(applicantRecordId: $applicantRecordId) {\n    firstName\n    lastName\n    term\n    program\n    position\n    resumeUrl\n    applicationStatus\n    skillCategory\n    isApplicantFlagged\n    hasRoleConflict\n    isShortlistedForOffer\n    interviewers {\n      firstName\n      lastName\n    }\n    interview {\n      skill\n      passionFSG\n      teamPlayer\n      desireToLearn\n      comments\n    }\n    interviewStatus\n    interviewScore\n    interviewedApplicantRecordId\n    interviewDate\n  }\n}": typeof types.InterviewDashboardSidePanelDocument,
    "query InterviewGroup($groupId: ID!) {\n  interviewGroup(groupId: $groupId) {\n    id\n    schedulingLink\n    status\n  }\n}": typeof types.InterviewGroupDocument,
    "query InterviewInvites($pageNumber: Int!, $resultsPerPage: Int!, $status: [InterviewGroupStatus!], $filters: InterviewInvitesFilters) {\n  interviewInvites(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    status: $status\n    filters: $filters\n  ) {\n    id\n    interviewers {\n      id\n      firstName\n      lastName\n    }\n    interviewees {\n      firstName\n      lastName\n      position\n    }\n    position\n    schedulingLink\n    status\n  }\n}": typeof types.InterviewInvitesDocument,
    "query InterviewInvitesCounts($filters: InterviewInvitesFilters) {\n  interviewInvitesCounts(filters: $filters) {\n    ready\n    sent\n  }\n}": typeof types.InterviewInvitesCountsDocument,
    "query InterviewNotes($interviewedApplicantRecordId: ID!) {\n  interviewNotes(interviewedApplicantRecordId: $interviewedApplicantRecordId) {\n    fileId\n    fileName\n    signedUrl\n  }\n}": typeof types.InterviewNotesDocument,
    "query InterviewReviewDetails($applicantRecordId: ID!) {\n  interviewReviewDetails(applicantRecordId: $applicantRecordId) {\n    applicantRecord {\n      id\n      position\n      combinedReviewScore\n    }\n    reviewedApplicantRecords {\n      reviewer {\n        id\n        firstName\n        lastName\n        email\n        role\n        position\n        isArchived\n      }\n      reviewedApplicantRecord {\n        review {\n          passionFSG\n          teamPlayer\n          desireToLearn\n          skill\n          skillCategory\n          comments\n        }\n        status\n        score\n        reviewerHasConflict\n      }\n    }\n  }\n}": typeof types.InterviewReviewDetailsDocument,
    "query InterviewUnmatchedApplicants {\n  interviewUnmatchedApplicants {\n    position\n    applicants {\n      applicantRecordId\n      interviewedApplicantRecordId\n      firstName\n      lastName\n    }\n  }\n}": typeof types.InterviewUnmatchedApplicantsDocument,
    "query InterviewedApplicantRecordByApplicantRecordId($applicantRecordId: ID!) {\n  interviewedApplicantRecordByApplicantRecordId(\n    applicantRecordId: $applicantRecordId\n  ) {\n    id\n    applicantRecordId\n    score\n    status\n    interviewNotesId\n    interviewJson {\n      passionFSG\n      teamPlayer\n      desireToLearn\n      skill\n      skillCategory\n      comments\n    }\n  }\n}": typeof types.InterviewedApplicantRecordByApplicantRecordIdDocument,
    "query InterviewedApplicantsByUserId($userId: ID!) {\n  interviewedApplicantsByUserId(userId: $userId) {\n    applicantRecordId\n    interviewStatus\n    applicantFirstName\n    applicantLastName\n  }\n}": typeof types.InterviewedApplicantsByUserIdDocument,
    "query InterviewedPairingsByUserId($userId: ID!) {\n  interviewedPairingsByUserId(userId: $userId) {\n    interviewedGroupId\n    interviewGroupStatus\n    groupMembers {\n      id\n      firstName\n      lastName\n      email\n      role\n      position\n      isArchived\n    }\n  }\n}": typeof types.InterviewedPairingsByUserIdDocument,
    "query InterviewersByGroupId($groupId: ID!) {\n  interviewersByGroupId(groupId: $groupId) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n  }\n}": typeof types.InterviewersByGroupIdDocument,
    "query IsAuthorizedByRole($accessToken: String!, $roles: [Role!]!) {\n  isAuthorizedByRole(accessToken: $accessToken, roles: $roles)\n}": typeof types.IsAuthorizedByRoleDocument,
    "mutation Login($email: String!, $password: String!) {\n  login(email: $email, password: $password) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n    accessToken\n  }\n}": typeof types.LoginDocument,
    "mutation LoginWithGoogle($idToken: String!) {\n  loginWithGoogle(idToken: $idToken) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n    accessToken\n    refreshToken\n  }\n}": typeof types.LoginWithGoogleDocument,
    "mutation Logout($userId: ID!) {\n  logout(userId: $userId)\n}": typeof types.LogoutDocument,
    "query MembersDashboard($pageNumber: Int!, $resultsPerPage: Int!, $filters: MembersDashboardFilters) {\n  membersDashboard(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    filters: $filters\n  ) {\n    id\n    firstName\n    lastName\n    role\n    team\n    joined\n    isArchived\n  }\n}": typeof types.MembersDashboardDocument,
    "query MembersDashboardCount($filters: MembersDashboardFilters) {\n  membersDashboardCount(filters: $filters)\n}": typeof types.MembersDashboardCountDocument,
    "query MembersDashboardFilterOptions {\n  membersDashboardFilterOptions {\n    positions {\n      value\n      label\n    }\n    activeTeams {\n      value\n      label\n    }\n    statuses {\n      value\n      label\n    }\n  }\n}": typeof types.MembersDashboardFilterOptionsDocument,
    "query MembersDashboardSidePanel($userId: ID!) {\n  membersDashboardSidePanel(userId: $userId) {\n    id\n    firstName\n    lastName\n    role\n    team\n    joined\n    isArchived\n    pastTeams {\n      team\n      role\n      term\n    }\n  }\n}": typeof types.MembersDashboardSidePanelDocument,
    "query Positions($isArchived: Boolean) {\n  positions(isArchived: $isArchived) {\n    title\n    isArchived\n  }\n}": typeof types.PositionsDocument,
    "query Projects($isArchived: Boolean) {\n  projects(isArchived: $isArchived) {\n    id\n    projectName\n    isArchived\n  }\n}": typeof types.ProjectsDocument,
    "mutation ReassignInterviewer($applicantRecordId: ID!, $oldInterviewerId: ID!, $newInterviewerId: ID!) {\n  reassignInterviewer(\n    applicantRecordId: $applicantRecordId\n    oldInterviewerId: $oldInterviewerId\n    newInterviewerId: $newInterviewerId\n  ) {\n    interviewedApplicantRecordId\n    interviewerId\n    groupId\n  }\n}": typeof types.ReassignInterviewerDocument,
    "mutation ReassignReviewer($applicantRecordId: ID!, $oldReviewerId: ID!, $newReviewerId: ID!) {\n  reassignReviewer(\n    applicantRecordId: $applicantRecordId\n    oldReviewerId: $oldReviewerId\n    newReviewerId: $newReviewerId\n  ) {\n    applicantRecordId\n    reviewerId\n    status\n  }\n}": typeof types.ReassignReviewerDocument,
    "mutation Refresh($refreshToken: String!) {\n  refresh(refreshToken: $refreshToken)\n}": typeof types.RefreshDocument,
    "mutation ReportInterviewConflict($interviewedApplicantRecordId: ID!, $interviewerId: ID!, $interviewHasConflict: InterviewConflict!) {\n  reportInterviewConflict(\n    interviewedApplicantRecordId: $interviewedApplicantRecordId\n    interviewerId: $interviewerId\n    interviewHasConflict: $interviewHasConflict\n  ) {\n    id\n    status\n  }\n}": typeof types.ReportInterviewConflictDocument,
    "mutation ReportReviewConflict($applicantRecordId: ID!, $reviewerId: ID!) {\n  reportReviewConflict(\n    applicantRecordId: $applicantRecordId\n    reviewerId: $reviewerId\n  ) {\n    applicantRecordId\n    reviewerId\n    status\n    score\n    reviewerHasConflict\n  }\n}": typeof types.ReportReviewConflictDocument,
    "query ReviewDashboard($pageNumber: Int!, $resultsPerPage: Int!, $sortBy: ReviewDashboardSortBy, $sortAscending: Boolean, $filters: ReviewDashboardFilters, $view: DashboardView) {\n  reviewDashboard(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    sortBy: $sortBy\n    sortAscending: $sortAscending\n    filters: $filters\n    view: $view\n  ) {\n    applicantRecordId\n    firstName\n    lastName\n    position\n    timesApplied\n    applicationStatus\n    choice\n    reviewers {\n      userInfo {\n        id\n        firstName\n        lastName\n        email\n        position\n        role\n        isArchived\n      }\n      reviewerHasConflict\n    }\n    totalScore\n    isApplicantFlagged\n    hasRoleConflict\n  }\n}": typeof types.ReviewDashboardDocument,
    "query ReviewDashboardApplicantRecordIds($sortBy: ReviewDashboardSortBy, $sortAscending: Boolean, $filters: ReviewDashboardFilters) {\n  reviewDashboardApplicantRecordIds(\n    sortBy: $sortBy\n    sortAscending: $sortAscending\n    filters: $filters\n  )\n}": typeof types.ReviewDashboardApplicantRecordIdsDocument,
    "query ReviewDashboardCSV {\n  reviewDashboardCSV\n}": typeof types.ReviewDashboardCsvDocument,
    "query ReviewDashboardCounts($filters: ReviewDashboardFilters) {\n  reviewDashboardCounts(filters: $filters) {\n    all\n    shortlisted\n    conflicts\n  }\n}": typeof types.ReviewDashboardCountsDocument,
    "query ReviewDashboardSidePanel($applicantRecordId: ID!) {\n  reviewDashboardSidePanel(applicantRecordId: $applicantRecordId) {\n    firstName\n    lastName\n    position\n    program\n    academicYear\n    resumeUrl\n    applicationStatus\n    skillCategory\n    shortlistedForInterview\n    isApplicantFlagged\n    hasRoleConflict\n    reviewDetails {\n      reviewStatus\n      reviewer {\n        id\n        firstName\n        lastName\n      }\n      review {\n        passionFSG\n        teamPlayer\n        desireToLearn\n        skill\n        skillCategory\n        comments\n      }\n    }\n  }\n}": typeof types.ReviewDashboardSidePanelDocument,
    "query ReviewedApplicantRecordsByApplicantRecordId($applicantRecordId: ID!) {\n  reviewedApplicantRecordsByApplicantRecordId(\n    applicantRecordId: $applicantRecordId\n  ) {\n    applicantRecord {\n      id\n      position\n      combinedReviewScore\n    }\n    reviewedApplicantRecords {\n      reviewer {\n        id\n        firstName\n        lastName\n        email\n        role\n        position\n        isArchived\n      }\n      reviewedApplicantRecord {\n        review {\n          passionFSG\n          teamPlayer\n          desireToLearn\n          skill\n          skillCategory\n          comments\n        }\n        status\n        score\n        reviewerHasConflict\n      }\n    }\n  }\n}": typeof types.ReviewedApplicantRecordsByApplicantRecordIdDocument,
    "query ReviewedApplicantsByUserId($userId: ID!) {\n  reviewedApplicantsByUserId(userId: $userId) {\n    applicantRecordId\n    reviewStatus\n    applicantFirstName\n    applicantLastName\n  }\n}": typeof types.ReviewedApplicantsByUserIdDocument,
    "mutation SendOfferEmails($ids: [ID!]!) {\n  sendOfferEmails(ids: $ids) {\n    sent\n    failed {\n      to\n      error\n    }\n  }\n}": typeof types.SendOfferEmailsDocument,
    "mutation SendRejectionEmails($ids: [ID!]!) {\n  sendRejectionEmails(ids: $ids) {\n    sent\n    failed {\n      to\n      error\n    }\n  }\n}": typeof types.SendRejectionEmailsDocument,
    "mutation SubmitInterviewScores($interviewedApplicantRecordId: ID!, $interviewJson: InterviewInput!) {\n  submitInterviewScores(\n    interviewedApplicantRecordId: $interviewedApplicantRecordId\n    interviewJson: $interviewJson\n  ) {\n    id\n    score\n    status\n    interviewJson {\n      passionFSG\n      teamPlayer\n      desireToLearn\n      skill\n      skillCategory\n      comments\n    }\n  }\n}": typeof types.SubmitInterviewScoresDocument,
    "query TeamsDashboard($isArchived: Boolean) {\n  teamsDashboard(isArchived: $isArchived) {\n    id\n    projectName\n    isArchived\n    members {\n      id\n      firstName\n      lastName\n      role\n      joined\n      termsOnProject\n      isArchived\n    }\n  }\n}": typeof types.TeamsDashboardDocument,
    "mutation UpdateAdminComment($id: ID!, $adminComment: UpdateAdminCommentDTO!) {\n  updateAdminComment(id: $id, adminComment: $adminComment) {\n    id\n    userId\n    applicantRecordId\n    comment\n    createdAt\n    updatedAt\n  }\n}": typeof types.UpdateAdminCommentDocument,
    "mutation UpdateApplicantRecordIsApplicantFlagged($id: ID!, $flagValue: Boolean!) {\n  updateApplicantRecordIsApplicantFlagged(id: $id, flagValue: $flagValue) {\n    id\n    isApplicantFlagged\n  }\n}": typeof types.UpdateApplicantRecordIsApplicantFlaggedDocument,
    "mutation UpdateApplicantRecordShortlistedForInterview($id: ID!, $shortlistedValue: Boolean!) {\n  updateApplicantRecordShortlistedForInterview(\n    id: $id\n    shortlistedValue: $shortlistedValue\n  ) {\n    id\n    isShortlistedForInterview\n  }\n}": typeof types.UpdateApplicantRecordShortlistedForInterviewDocument,
    "mutation UpdateApplicantRecordStatus($id: ID!, $status: ApplicationStatus!) {\n  updateApplicantRecordStatus(id: $id, status: $status) {\n    id\n    status\n  }\n}": typeof types.UpdateApplicantRecordStatusDocument,
    "mutation UpdateInterviewGroup($groupId: ID!, $interviewGroup: UpdateInterviewGroupDTO!) {\n  updateInterviewGroup(groupId: $groupId, interviewGroup: $interviewGroup) {\n    id\n    schedulingLink\n    status\n  }\n}": typeof types.UpdateInterviewGroupDocument,
    "mutation UpdateInterviewGroupSchedulingLink($groupId: ID!, $schedulingLink: String!) {\n  updateInterviewGroupSchedulingLink(\n    groupId: $groupId\n    schedulingLink: $schedulingLink\n  ) {\n    id\n    schedulingLink\n    status\n  }\n}": typeof types.UpdateInterviewGroupSchedulingLinkDocument,
    "mutation UpdateReviewedApplicantRecord($applicantRecordId: ID!, $reviewerId: ID!, $reviewedApplicantRecord: UpdateReviewedApplicantRecordDTO!) {\n  updateReviewedApplicantRecord(\n    applicantRecordId: $applicantRecordId\n    reviewerId: $reviewerId\n    reviewedApplicantRecord: $reviewedApplicantRecord\n  ) {\n    applicantRecordId\n    reviewerId\n    status\n    score\n    reviewerHasConflict\n  }\n}": typeof types.UpdateReviewedApplicantRecordDocument,
    "mutation UploadInterviewNotes($interviewedApplicantRecordId: ID!, $file: Upload!) {\n  uploadInterviewNotes(\n    interviewedApplicantRecordId: $interviewedApplicantRecordId\n    file: $file\n  ) {\n    fileId\n    fileName\n    signedUrl\n  }\n}": typeof types.UploadInterviewNotesDocument,
    "query UsersByPosition($position: String!) {\n  usersByPosition(position: $position) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n  }\n}": typeof types.UsersByPositionDocument,
};
const documents: Documents = {
    "query AdminCommentsByApplicantRecordId($applicantRecordId: ID!) {\n  adminCommentsByApplicantRecordId(applicantRecordId: $applicantRecordId) {\n    id\n    userId\n    applicantRecordId\n    comment\n    createdAt\n    updatedAt\n  }\n}": types.AdminCommentsByApplicantRecordIdDocument,
    "query Application($applicantRecordId: ID!) {\n  application(applicantRecordId: $applicantRecordId) {\n    id\n    academicOrCoop\n    academicYear\n    email\n    firstName\n    lastName\n    heardFrom\n    locationPreference\n    program\n    pronouns\n    pronounsSpecified\n    resumeUrl\n    roleSpecificQuestions {\n      question\n      answer\n    }\n    shortAnswerQuestions {\n      question\n      answer\n    }\n    status\n    term\n    timesApplied\n  }\n}": types.ApplicationDocument,
    "mutation ArchiveProject($id: ID!) {\n  archiveProject(id: $id) {\n    id\n    projectName\n    isArchived\n  }\n}": types.ArchiveProjectDocument,
    "mutation BulkUpdateApplicantRecordsStatus($ids: [ID!]!, $status: ApplicationStatus!) {\n  bulkUpdateApplicantRecordsStatus(ids: $ids, status: $status) {\n    id\n    status\n  }\n}": types.BulkUpdateApplicantRecordsStatusDocument,
    "query CanAccessInterview($applicantRecordId: ID!) {\n  canAccessInterview(applicantRecordId: $applicantRecordId)\n}": types.CanAccessInterviewDocument,
    "query CanAccessInterviewGroup($groupId: ID!) {\n  canAccessInterviewGroup(groupId: $groupId)\n}": types.CanAccessInterviewGroupDocument,
    "query CanReviewApplicant($applicantRecordId: ID!) {\n  canReviewApplicant(applicantRecordId: $applicantRecordId)\n}": types.CanReviewApplicantDocument,
    "mutation CreateAdminComment($adminComment: CreateAdminCommentDTO!) {\n  createAdminComment(adminComment: $adminComment) {\n    id\n    userId\n    applicantRecordId\n    comment\n    createdAt\n    updatedAt\n  }\n}": types.CreateAdminCommentDocument,
    "mutation CreateProject($projectName: String!) {\n  createProject(projectName: $projectName) {\n    id\n    projectName\n    isArchived\n  }\n}": types.CreateProjectDocument,
    "query DashboardFilterOptions($department: String) {\n  dashboardFilterOptions(department: $department) {\n    positions {\n      value\n      label\n    }\n    applicationStatuses {\n      value\n      label\n    }\n    skillCategories {\n      value\n      label\n    }\n    scoreRanges {\n      value\n      label\n    }\n    years {\n      value\n      label\n    }\n    bookmarked {\n      value\n      label\n    }\n  }\n}": types.DashboardFilterOptionsDocument,
    "mutation DeleteAdminCommentById($id: ID!) {\n  deleteAdminCommentById(id: $id) {\n    id\n  }\n}": types.DeleteAdminCommentByIdDocument,
    "mutation DeleteUserById($id: ID!) {\n  deleteUserById(id: $id)\n}": types.DeleteUserByIdDocument,
    "query Departments {\n  departments {\n    slug\n    name\n  }\n}": types.DepartmentsDocument,
    "query InterviewApplication($applicantRecordId: ID!) {\n  interviewApplication(applicantRecordId: $applicantRecordId) {\n    id\n    academicOrCoop\n    academicYear\n    email\n    firstName\n    lastName\n    heardFrom\n    locationPreference\n    program\n    pronouns\n    pronounsSpecified\n    resumeUrl\n    roleSpecificQuestions {\n      question\n      answer\n    }\n    shortAnswerQuestions {\n      question\n      answer\n    }\n    status\n    term\n    timesApplied\n  }\n}": types.InterviewApplicationDocument,
    "query InterviewDashboard($pageNumber: Int!, $resultsPerPage: Int!, $sortBy: InterviewDashboardSortBy, $view: DashboardView, $sortAscending: Boolean, $filters: InterviewDashboardFilters) {\n  interviewDashboard(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    sortBy: $sortBy\n    view: $view\n    sortAscending: $sortAscending\n    filters: $filters\n  ) {\n    applicantRecordId\n    firstName\n    lastName\n    position\n    applicationStatus\n    isApplicantFlagged\n    hasRoleConflict\n    interviewers {\n      userInfo {\n        id\n        firstName\n        lastName\n      }\n      interviewHasConflict\n    }\n    interviewScore\n  }\n}": types.InterviewDashboardDocument,
    "query InterviewDashboardCounts($filters: InterviewDashboardFilters) {\n  interviewDashboardCounts(filters: $filters) {\n    all\n    shortlisted\n    conflicts\n  }\n}": types.InterviewDashboardCountsDocument,
    "query InterviewDashboardSidePanel($applicantRecordId: ID!) {\n  interviewDashboardSidePanel(applicantRecordId: $applicantRecordId) {\n    firstName\n    lastName\n    term\n    program\n    position\n    resumeUrl\n    applicationStatus\n    skillCategory\n    isApplicantFlagged\n    hasRoleConflict\n    isShortlistedForOffer\n    interviewers {\n      firstName\n      lastName\n    }\n    interview {\n      skill\n      passionFSG\n      teamPlayer\n      desireToLearn\n      comments\n    }\n    interviewStatus\n    interviewScore\n    interviewedApplicantRecordId\n    interviewDate\n  }\n}": types.InterviewDashboardSidePanelDocument,
    "query InterviewGroup($groupId: ID!) {\n  interviewGroup(groupId: $groupId) {\n    id\n    schedulingLink\n    status\n  }\n}": types.InterviewGroupDocument,
    "query InterviewInvites($pageNumber: Int!, $resultsPerPage: Int!, $status: [InterviewGroupStatus!], $filters: InterviewInvitesFilters) {\n  interviewInvites(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    status: $status\n    filters: $filters\n  ) {\n    id\n    interviewers {\n      id\n      firstName\n      lastName\n    }\n    interviewees {\n      firstName\n      lastName\n      position\n    }\n    position\n    schedulingLink\n    status\n  }\n}": types.InterviewInvitesDocument,
    "query InterviewInvitesCounts($filters: InterviewInvitesFilters) {\n  interviewInvitesCounts(filters: $filters) {\n    ready\n    sent\n  }\n}": types.InterviewInvitesCountsDocument,
    "query InterviewNotes($interviewedApplicantRecordId: ID!) {\n  interviewNotes(interviewedApplicantRecordId: $interviewedApplicantRecordId) {\n    fileId\n    fileName\n    signedUrl\n  }\n}": types.InterviewNotesDocument,
    "query InterviewReviewDetails($applicantRecordId: ID!) {\n  interviewReviewDetails(applicantRecordId: $applicantRecordId) {\n    applicantRecord {\n      id\n      position\n      combinedReviewScore\n    }\n    reviewedApplicantRecords {\n      reviewer {\n        id\n        firstName\n        lastName\n        email\n        role\n        position\n        isArchived\n      }\n      reviewedApplicantRecord {\n        review {\n          passionFSG\n          teamPlayer\n          desireToLearn\n          skill\n          skillCategory\n          comments\n        }\n        status\n        score\n        reviewerHasConflict\n      }\n    }\n  }\n}": types.InterviewReviewDetailsDocument,
    "query InterviewUnmatchedApplicants {\n  interviewUnmatchedApplicants {\n    position\n    applicants {\n      applicantRecordId\n      interviewedApplicantRecordId\n      firstName\n      lastName\n    }\n  }\n}": types.InterviewUnmatchedApplicantsDocument,
    "query InterviewedApplicantRecordByApplicantRecordId($applicantRecordId: ID!) {\n  interviewedApplicantRecordByApplicantRecordId(\n    applicantRecordId: $applicantRecordId\n  ) {\n    id\n    applicantRecordId\n    score\n    status\n    interviewNotesId\n    interviewJson {\n      passionFSG\n      teamPlayer\n      desireToLearn\n      skill\n      skillCategory\n      comments\n    }\n  }\n}": types.InterviewedApplicantRecordByApplicantRecordIdDocument,
    "query InterviewedApplicantsByUserId($userId: ID!) {\n  interviewedApplicantsByUserId(userId: $userId) {\n    applicantRecordId\n    interviewStatus\n    applicantFirstName\n    applicantLastName\n  }\n}": types.InterviewedApplicantsByUserIdDocument,
    "query InterviewedPairingsByUserId($userId: ID!) {\n  interviewedPairingsByUserId(userId: $userId) {\n    interviewedGroupId\n    interviewGroupStatus\n    groupMembers {\n      id\n      firstName\n      lastName\n      email\n      role\n      position\n      isArchived\n    }\n  }\n}": types.InterviewedPairingsByUserIdDocument,
    "query InterviewersByGroupId($groupId: ID!) {\n  interviewersByGroupId(groupId: $groupId) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n  }\n}": types.InterviewersByGroupIdDocument,
    "query IsAuthorizedByRole($accessToken: String!, $roles: [Role!]!) {\n  isAuthorizedByRole(accessToken: $accessToken, roles: $roles)\n}": types.IsAuthorizedByRoleDocument,
    "mutation Login($email: String!, $password: String!) {\n  login(email: $email, password: $password) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n    accessToken\n  }\n}": types.LoginDocument,
    "mutation LoginWithGoogle($idToken: String!) {\n  loginWithGoogle(idToken: $idToken) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n    accessToken\n    refreshToken\n  }\n}": types.LoginWithGoogleDocument,
    "mutation Logout($userId: ID!) {\n  logout(userId: $userId)\n}": types.LogoutDocument,
    "query MembersDashboard($pageNumber: Int!, $resultsPerPage: Int!, $filters: MembersDashboardFilters) {\n  membersDashboard(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    filters: $filters\n  ) {\n    id\n    firstName\n    lastName\n    role\n    team\n    joined\n    isArchived\n  }\n}": types.MembersDashboardDocument,
    "query MembersDashboardCount($filters: MembersDashboardFilters) {\n  membersDashboardCount(filters: $filters)\n}": types.MembersDashboardCountDocument,
    "query MembersDashboardFilterOptions {\n  membersDashboardFilterOptions {\n    positions {\n      value\n      label\n    }\n    activeTeams {\n      value\n      label\n    }\n    statuses {\n      value\n      label\n    }\n  }\n}": types.MembersDashboardFilterOptionsDocument,
    "query MembersDashboardSidePanel($userId: ID!) {\n  membersDashboardSidePanel(userId: $userId) {\n    id\n    firstName\n    lastName\n    role\n    team\n    joined\n    isArchived\n    pastTeams {\n      team\n      role\n      term\n    }\n  }\n}": types.MembersDashboardSidePanelDocument,
    "query Positions($isArchived: Boolean) {\n  positions(isArchived: $isArchived) {\n    title\n    isArchived\n  }\n}": types.PositionsDocument,
    "query Projects($isArchived: Boolean) {\n  projects(isArchived: $isArchived) {\n    id\n    projectName\n    isArchived\n  }\n}": types.ProjectsDocument,
    "mutation ReassignInterviewer($applicantRecordId: ID!, $oldInterviewerId: ID!, $newInterviewerId: ID!) {\n  reassignInterviewer(\n    applicantRecordId: $applicantRecordId\n    oldInterviewerId: $oldInterviewerId\n    newInterviewerId: $newInterviewerId\n  ) {\n    interviewedApplicantRecordId\n    interviewerId\n    groupId\n  }\n}": types.ReassignInterviewerDocument,
    "mutation ReassignReviewer($applicantRecordId: ID!, $oldReviewerId: ID!, $newReviewerId: ID!) {\n  reassignReviewer(\n    applicantRecordId: $applicantRecordId\n    oldReviewerId: $oldReviewerId\n    newReviewerId: $newReviewerId\n  ) {\n    applicantRecordId\n    reviewerId\n    status\n  }\n}": types.ReassignReviewerDocument,
    "mutation Refresh($refreshToken: String!) {\n  refresh(refreshToken: $refreshToken)\n}": types.RefreshDocument,
    "mutation ReportInterviewConflict($interviewedApplicantRecordId: ID!, $interviewerId: ID!, $interviewHasConflict: InterviewConflict!) {\n  reportInterviewConflict(\n    interviewedApplicantRecordId: $interviewedApplicantRecordId\n    interviewerId: $interviewerId\n    interviewHasConflict: $interviewHasConflict\n  ) {\n    id\n    status\n  }\n}": types.ReportInterviewConflictDocument,
    "mutation ReportReviewConflict($applicantRecordId: ID!, $reviewerId: ID!) {\n  reportReviewConflict(\n    applicantRecordId: $applicantRecordId\n    reviewerId: $reviewerId\n  ) {\n    applicantRecordId\n    reviewerId\n    status\n    score\n    reviewerHasConflict\n  }\n}": types.ReportReviewConflictDocument,
    "query ReviewDashboard($pageNumber: Int!, $resultsPerPage: Int!, $sortBy: ReviewDashboardSortBy, $sortAscending: Boolean, $filters: ReviewDashboardFilters, $view: DashboardView) {\n  reviewDashboard(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    sortBy: $sortBy\n    sortAscending: $sortAscending\n    filters: $filters\n    view: $view\n  ) {\n    applicantRecordId\n    firstName\n    lastName\n    position\n    timesApplied\n    applicationStatus\n    choice\n    reviewers {\n      userInfo {\n        id\n        firstName\n        lastName\n        email\n        position\n        role\n        isArchived\n      }\n      reviewerHasConflict\n    }\n    totalScore\n    isApplicantFlagged\n    hasRoleConflict\n  }\n}": types.ReviewDashboardDocument,
    "query ReviewDashboardApplicantRecordIds($sortBy: ReviewDashboardSortBy, $sortAscending: Boolean, $filters: ReviewDashboardFilters) {\n  reviewDashboardApplicantRecordIds(\n    sortBy: $sortBy\n    sortAscending: $sortAscending\n    filters: $filters\n  )\n}": types.ReviewDashboardApplicantRecordIdsDocument,
    "query ReviewDashboardCSV {\n  reviewDashboardCSV\n}": types.ReviewDashboardCsvDocument,
    "query ReviewDashboardCounts($filters: ReviewDashboardFilters) {\n  reviewDashboardCounts(filters: $filters) {\n    all\n    shortlisted\n    conflicts\n  }\n}": types.ReviewDashboardCountsDocument,
    "query ReviewDashboardSidePanel($applicantRecordId: ID!) {\n  reviewDashboardSidePanel(applicantRecordId: $applicantRecordId) {\n    firstName\n    lastName\n    position\n    program\n    academicYear\n    resumeUrl\n    applicationStatus\n    skillCategory\n    shortlistedForInterview\n    isApplicantFlagged\n    hasRoleConflict\n    reviewDetails {\n      reviewStatus\n      reviewer {\n        id\n        firstName\n        lastName\n      }\n      review {\n        passionFSG\n        teamPlayer\n        desireToLearn\n        skill\n        skillCategory\n        comments\n      }\n    }\n  }\n}": types.ReviewDashboardSidePanelDocument,
    "query ReviewedApplicantRecordsByApplicantRecordId($applicantRecordId: ID!) {\n  reviewedApplicantRecordsByApplicantRecordId(\n    applicantRecordId: $applicantRecordId\n  ) {\n    applicantRecord {\n      id\n      position\n      combinedReviewScore\n    }\n    reviewedApplicantRecords {\n      reviewer {\n        id\n        firstName\n        lastName\n        email\n        role\n        position\n        isArchived\n      }\n      reviewedApplicantRecord {\n        review {\n          passionFSG\n          teamPlayer\n          desireToLearn\n          skill\n          skillCategory\n          comments\n        }\n        status\n        score\n        reviewerHasConflict\n      }\n    }\n  }\n}": types.ReviewedApplicantRecordsByApplicantRecordIdDocument,
    "query ReviewedApplicantsByUserId($userId: ID!) {\n  reviewedApplicantsByUserId(userId: $userId) {\n    applicantRecordId\n    reviewStatus\n    applicantFirstName\n    applicantLastName\n  }\n}": types.ReviewedApplicantsByUserIdDocument,
    "mutation SendOfferEmails($ids: [ID!]!) {\n  sendOfferEmails(ids: $ids) {\n    sent\n    failed {\n      to\n      error\n    }\n  }\n}": types.SendOfferEmailsDocument,
    "mutation SendRejectionEmails($ids: [ID!]!) {\n  sendRejectionEmails(ids: $ids) {\n    sent\n    failed {\n      to\n      error\n    }\n  }\n}": types.SendRejectionEmailsDocument,
    "mutation SubmitInterviewScores($interviewedApplicantRecordId: ID!, $interviewJson: InterviewInput!) {\n  submitInterviewScores(\n    interviewedApplicantRecordId: $interviewedApplicantRecordId\n    interviewJson: $interviewJson\n  ) {\n    id\n    score\n    status\n    interviewJson {\n      passionFSG\n      teamPlayer\n      desireToLearn\n      skill\n      skillCategory\n      comments\n    }\n  }\n}": types.SubmitInterviewScoresDocument,
    "query TeamsDashboard($isArchived: Boolean) {\n  teamsDashboard(isArchived: $isArchived) {\n    id\n    projectName\n    isArchived\n    members {\n      id\n      firstName\n      lastName\n      role\n      joined\n      termsOnProject\n      isArchived\n    }\n  }\n}": types.TeamsDashboardDocument,
    "mutation UpdateAdminComment($id: ID!, $adminComment: UpdateAdminCommentDTO!) {\n  updateAdminComment(id: $id, adminComment: $adminComment) {\n    id\n    userId\n    applicantRecordId\n    comment\n    createdAt\n    updatedAt\n  }\n}": types.UpdateAdminCommentDocument,
    "mutation UpdateApplicantRecordIsApplicantFlagged($id: ID!, $flagValue: Boolean!) {\n  updateApplicantRecordIsApplicantFlagged(id: $id, flagValue: $flagValue) {\n    id\n    isApplicantFlagged\n  }\n}": types.UpdateApplicantRecordIsApplicantFlaggedDocument,
    "mutation UpdateApplicantRecordShortlistedForInterview($id: ID!, $shortlistedValue: Boolean!) {\n  updateApplicantRecordShortlistedForInterview(\n    id: $id\n    shortlistedValue: $shortlistedValue\n  ) {\n    id\n    isShortlistedForInterview\n  }\n}": types.UpdateApplicantRecordShortlistedForInterviewDocument,
    "mutation UpdateApplicantRecordStatus($id: ID!, $status: ApplicationStatus!) {\n  updateApplicantRecordStatus(id: $id, status: $status) {\n    id\n    status\n  }\n}": types.UpdateApplicantRecordStatusDocument,
    "mutation UpdateInterviewGroup($groupId: ID!, $interviewGroup: UpdateInterviewGroupDTO!) {\n  updateInterviewGroup(groupId: $groupId, interviewGroup: $interviewGroup) {\n    id\n    schedulingLink\n    status\n  }\n}": types.UpdateInterviewGroupDocument,
    "mutation UpdateInterviewGroupSchedulingLink($groupId: ID!, $schedulingLink: String!) {\n  updateInterviewGroupSchedulingLink(\n    groupId: $groupId\n    schedulingLink: $schedulingLink\n  ) {\n    id\n    schedulingLink\n    status\n  }\n}": types.UpdateInterviewGroupSchedulingLinkDocument,
    "mutation UpdateReviewedApplicantRecord($applicantRecordId: ID!, $reviewerId: ID!, $reviewedApplicantRecord: UpdateReviewedApplicantRecordDTO!) {\n  updateReviewedApplicantRecord(\n    applicantRecordId: $applicantRecordId\n    reviewerId: $reviewerId\n    reviewedApplicantRecord: $reviewedApplicantRecord\n  ) {\n    applicantRecordId\n    reviewerId\n    status\n    score\n    reviewerHasConflict\n  }\n}": types.UpdateReviewedApplicantRecordDocument,
    "mutation UploadInterviewNotes($interviewedApplicantRecordId: ID!, $file: Upload!) {\n  uploadInterviewNotes(\n    interviewedApplicantRecordId: $interviewedApplicantRecordId\n    file: $file\n  ) {\n    fileId\n    fileName\n    signedUrl\n  }\n}": types.UploadInterviewNotesDocument,
    "query UsersByPosition($position: String!) {\n  usersByPosition(position: $position) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n  }\n}": types.UsersByPositionDocument,
};

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = gql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function gql(source: string): unknown;

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query AdminCommentsByApplicantRecordId($applicantRecordId: ID!) {\n  adminCommentsByApplicantRecordId(applicantRecordId: $applicantRecordId) {\n    id\n    userId\n    applicantRecordId\n    comment\n    createdAt\n    updatedAt\n  }\n}"): (typeof documents)["query AdminCommentsByApplicantRecordId($applicantRecordId: ID!) {\n  adminCommentsByApplicantRecordId(applicantRecordId: $applicantRecordId) {\n    id\n    userId\n    applicantRecordId\n    comment\n    createdAt\n    updatedAt\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query Application($applicantRecordId: ID!) {\n  application(applicantRecordId: $applicantRecordId) {\n    id\n    academicOrCoop\n    academicYear\n    email\n    firstName\n    lastName\n    heardFrom\n    locationPreference\n    program\n    pronouns\n    pronounsSpecified\n    resumeUrl\n    roleSpecificQuestions {\n      question\n      answer\n    }\n    shortAnswerQuestions {\n      question\n      answer\n    }\n    status\n    term\n    timesApplied\n  }\n}"): (typeof documents)["query Application($applicantRecordId: ID!) {\n  application(applicantRecordId: $applicantRecordId) {\n    id\n    academicOrCoop\n    academicYear\n    email\n    firstName\n    lastName\n    heardFrom\n    locationPreference\n    program\n    pronouns\n    pronounsSpecified\n    resumeUrl\n    roleSpecificQuestions {\n      question\n      answer\n    }\n    shortAnswerQuestions {\n      question\n      answer\n    }\n    status\n    term\n    timesApplied\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation ArchiveProject($id: ID!) {\n  archiveProject(id: $id) {\n    id\n    projectName\n    isArchived\n  }\n}"): (typeof documents)["mutation ArchiveProject($id: ID!) {\n  archiveProject(id: $id) {\n    id\n    projectName\n    isArchived\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation BulkUpdateApplicantRecordsStatus($ids: [ID!]!, $status: ApplicationStatus!) {\n  bulkUpdateApplicantRecordsStatus(ids: $ids, status: $status) {\n    id\n    status\n  }\n}"): (typeof documents)["mutation BulkUpdateApplicantRecordsStatus($ids: [ID!]!, $status: ApplicationStatus!) {\n  bulkUpdateApplicantRecordsStatus(ids: $ids, status: $status) {\n    id\n    status\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query CanAccessInterview($applicantRecordId: ID!) {\n  canAccessInterview(applicantRecordId: $applicantRecordId)\n}"): (typeof documents)["query CanAccessInterview($applicantRecordId: ID!) {\n  canAccessInterview(applicantRecordId: $applicantRecordId)\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query CanAccessInterviewGroup($groupId: ID!) {\n  canAccessInterviewGroup(groupId: $groupId)\n}"): (typeof documents)["query CanAccessInterviewGroup($groupId: ID!) {\n  canAccessInterviewGroup(groupId: $groupId)\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query CanReviewApplicant($applicantRecordId: ID!) {\n  canReviewApplicant(applicantRecordId: $applicantRecordId)\n}"): (typeof documents)["query CanReviewApplicant($applicantRecordId: ID!) {\n  canReviewApplicant(applicantRecordId: $applicantRecordId)\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation CreateAdminComment($adminComment: CreateAdminCommentDTO!) {\n  createAdminComment(adminComment: $adminComment) {\n    id\n    userId\n    applicantRecordId\n    comment\n    createdAt\n    updatedAt\n  }\n}"): (typeof documents)["mutation CreateAdminComment($adminComment: CreateAdminCommentDTO!) {\n  createAdminComment(adminComment: $adminComment) {\n    id\n    userId\n    applicantRecordId\n    comment\n    createdAt\n    updatedAt\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation CreateProject($projectName: String!) {\n  createProject(projectName: $projectName) {\n    id\n    projectName\n    isArchived\n  }\n}"): (typeof documents)["mutation CreateProject($projectName: String!) {\n  createProject(projectName: $projectName) {\n    id\n    projectName\n    isArchived\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query DashboardFilterOptions($department: String) {\n  dashboardFilterOptions(department: $department) {\n    positions {\n      value\n      label\n    }\n    applicationStatuses {\n      value\n      label\n    }\n    skillCategories {\n      value\n      label\n    }\n    scoreRanges {\n      value\n      label\n    }\n    years {\n      value\n      label\n    }\n    bookmarked {\n      value\n      label\n    }\n  }\n}"): (typeof documents)["query DashboardFilterOptions($department: String) {\n  dashboardFilterOptions(department: $department) {\n    positions {\n      value\n      label\n    }\n    applicationStatuses {\n      value\n      label\n    }\n    skillCategories {\n      value\n      label\n    }\n    scoreRanges {\n      value\n      label\n    }\n    years {\n      value\n      label\n    }\n    bookmarked {\n      value\n      label\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation DeleteAdminCommentById($id: ID!) {\n  deleteAdminCommentById(id: $id) {\n    id\n  }\n}"): (typeof documents)["mutation DeleteAdminCommentById($id: ID!) {\n  deleteAdminCommentById(id: $id) {\n    id\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation DeleteUserById($id: ID!) {\n  deleteUserById(id: $id)\n}"): (typeof documents)["mutation DeleteUserById($id: ID!) {\n  deleteUserById(id: $id)\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query Departments {\n  departments {\n    slug\n    name\n  }\n}"): (typeof documents)["query Departments {\n  departments {\n    slug\n    name\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewApplication($applicantRecordId: ID!) {\n  interviewApplication(applicantRecordId: $applicantRecordId) {\n    id\n    academicOrCoop\n    academicYear\n    email\n    firstName\n    lastName\n    heardFrom\n    locationPreference\n    program\n    pronouns\n    pronounsSpecified\n    resumeUrl\n    roleSpecificQuestions {\n      question\n      answer\n    }\n    shortAnswerQuestions {\n      question\n      answer\n    }\n    status\n    term\n    timesApplied\n  }\n}"): (typeof documents)["query InterviewApplication($applicantRecordId: ID!) {\n  interviewApplication(applicantRecordId: $applicantRecordId) {\n    id\n    academicOrCoop\n    academicYear\n    email\n    firstName\n    lastName\n    heardFrom\n    locationPreference\n    program\n    pronouns\n    pronounsSpecified\n    resumeUrl\n    roleSpecificQuestions {\n      question\n      answer\n    }\n    shortAnswerQuestions {\n      question\n      answer\n    }\n    status\n    term\n    timesApplied\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewDashboard($pageNumber: Int!, $resultsPerPage: Int!, $sortBy: InterviewDashboardSortBy, $view: DashboardView, $sortAscending: Boolean, $filters: InterviewDashboardFilters) {\n  interviewDashboard(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    sortBy: $sortBy\n    view: $view\n    sortAscending: $sortAscending\n    filters: $filters\n  ) {\n    applicantRecordId\n    firstName\n    lastName\n    position\n    applicationStatus\n    isApplicantFlagged\n    hasRoleConflict\n    interviewers {\n      userInfo {\n        id\n        firstName\n        lastName\n      }\n      interviewHasConflict\n    }\n    interviewScore\n  }\n}"): (typeof documents)["query InterviewDashboard($pageNumber: Int!, $resultsPerPage: Int!, $sortBy: InterviewDashboardSortBy, $view: DashboardView, $sortAscending: Boolean, $filters: InterviewDashboardFilters) {\n  interviewDashboard(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    sortBy: $sortBy\n    view: $view\n    sortAscending: $sortAscending\n    filters: $filters\n  ) {\n    applicantRecordId\n    firstName\n    lastName\n    position\n    applicationStatus\n    isApplicantFlagged\n    hasRoleConflict\n    interviewers {\n      userInfo {\n        id\n        firstName\n        lastName\n      }\n      interviewHasConflict\n    }\n    interviewScore\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewDashboardCounts($filters: InterviewDashboardFilters) {\n  interviewDashboardCounts(filters: $filters) {\n    all\n    shortlisted\n    conflicts\n  }\n}"): (typeof documents)["query InterviewDashboardCounts($filters: InterviewDashboardFilters) {\n  interviewDashboardCounts(filters: $filters) {\n    all\n    shortlisted\n    conflicts\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewDashboardSidePanel($applicantRecordId: ID!) {\n  interviewDashboardSidePanel(applicantRecordId: $applicantRecordId) {\n    firstName\n    lastName\n    term\n    program\n    position\n    resumeUrl\n    applicationStatus\n    skillCategory\n    isApplicantFlagged\n    hasRoleConflict\n    isShortlistedForOffer\n    interviewers {\n      firstName\n      lastName\n    }\n    interview {\n      skill\n      passionFSG\n      teamPlayer\n      desireToLearn\n      comments\n    }\n    interviewStatus\n    interviewScore\n    interviewedApplicantRecordId\n    interviewDate\n  }\n}"): (typeof documents)["query InterviewDashboardSidePanel($applicantRecordId: ID!) {\n  interviewDashboardSidePanel(applicantRecordId: $applicantRecordId) {\n    firstName\n    lastName\n    term\n    program\n    position\n    resumeUrl\n    applicationStatus\n    skillCategory\n    isApplicantFlagged\n    hasRoleConflict\n    isShortlistedForOffer\n    interviewers {\n      firstName\n      lastName\n    }\n    interview {\n      skill\n      passionFSG\n      teamPlayer\n      desireToLearn\n      comments\n    }\n    interviewStatus\n    interviewScore\n    interviewedApplicantRecordId\n    interviewDate\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewGroup($groupId: ID!) {\n  interviewGroup(groupId: $groupId) {\n    id\n    schedulingLink\n    status\n  }\n}"): (typeof documents)["query InterviewGroup($groupId: ID!) {\n  interviewGroup(groupId: $groupId) {\n    id\n    schedulingLink\n    status\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewInvites($pageNumber: Int!, $resultsPerPage: Int!, $status: [InterviewGroupStatus!], $filters: InterviewInvitesFilters) {\n  interviewInvites(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    status: $status\n    filters: $filters\n  ) {\n    id\n    interviewers {\n      id\n      firstName\n      lastName\n    }\n    interviewees {\n      firstName\n      lastName\n      position\n    }\n    position\n    schedulingLink\n    status\n  }\n}"): (typeof documents)["query InterviewInvites($pageNumber: Int!, $resultsPerPage: Int!, $status: [InterviewGroupStatus!], $filters: InterviewInvitesFilters) {\n  interviewInvites(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    status: $status\n    filters: $filters\n  ) {\n    id\n    interviewers {\n      id\n      firstName\n      lastName\n    }\n    interviewees {\n      firstName\n      lastName\n      position\n    }\n    position\n    schedulingLink\n    status\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewInvitesCounts($filters: InterviewInvitesFilters) {\n  interviewInvitesCounts(filters: $filters) {\n    ready\n    sent\n  }\n}"): (typeof documents)["query InterviewInvitesCounts($filters: InterviewInvitesFilters) {\n  interviewInvitesCounts(filters: $filters) {\n    ready\n    sent\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewNotes($interviewedApplicantRecordId: ID!) {\n  interviewNotes(interviewedApplicantRecordId: $interviewedApplicantRecordId) {\n    fileId\n    fileName\n    signedUrl\n  }\n}"): (typeof documents)["query InterviewNotes($interviewedApplicantRecordId: ID!) {\n  interviewNotes(interviewedApplicantRecordId: $interviewedApplicantRecordId) {\n    fileId\n    fileName\n    signedUrl\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewReviewDetails($applicantRecordId: ID!) {\n  interviewReviewDetails(applicantRecordId: $applicantRecordId) {\n    applicantRecord {\n      id\n      position\n      combinedReviewScore\n    }\n    reviewedApplicantRecords {\n      reviewer {\n        id\n        firstName\n        lastName\n        email\n        role\n        position\n        isArchived\n      }\n      reviewedApplicantRecord {\n        review {\n          passionFSG\n          teamPlayer\n          desireToLearn\n          skill\n          skillCategory\n          comments\n        }\n        status\n        score\n        reviewerHasConflict\n      }\n    }\n  }\n}"): (typeof documents)["query InterviewReviewDetails($applicantRecordId: ID!) {\n  interviewReviewDetails(applicantRecordId: $applicantRecordId) {\n    applicantRecord {\n      id\n      position\n      combinedReviewScore\n    }\n    reviewedApplicantRecords {\n      reviewer {\n        id\n        firstName\n        lastName\n        email\n        role\n        position\n        isArchived\n      }\n      reviewedApplicantRecord {\n        review {\n          passionFSG\n          teamPlayer\n          desireToLearn\n          skill\n          skillCategory\n          comments\n        }\n        status\n        score\n        reviewerHasConflict\n      }\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewUnmatchedApplicants {\n  interviewUnmatchedApplicants {\n    position\n    applicants {\n      applicantRecordId\n      interviewedApplicantRecordId\n      firstName\n      lastName\n    }\n  }\n}"): (typeof documents)["query InterviewUnmatchedApplicants {\n  interviewUnmatchedApplicants {\n    position\n    applicants {\n      applicantRecordId\n      interviewedApplicantRecordId\n      firstName\n      lastName\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewedApplicantRecordByApplicantRecordId($applicantRecordId: ID!) {\n  interviewedApplicantRecordByApplicantRecordId(\n    applicantRecordId: $applicantRecordId\n  ) {\n    id\n    applicantRecordId\n    score\n    status\n    interviewNotesId\n    interviewJson {\n      passionFSG\n      teamPlayer\n      desireToLearn\n      skill\n      skillCategory\n      comments\n    }\n  }\n}"): (typeof documents)["query InterviewedApplicantRecordByApplicantRecordId($applicantRecordId: ID!) {\n  interviewedApplicantRecordByApplicantRecordId(\n    applicantRecordId: $applicantRecordId\n  ) {\n    id\n    applicantRecordId\n    score\n    status\n    interviewNotesId\n    interviewJson {\n      passionFSG\n      teamPlayer\n      desireToLearn\n      skill\n      skillCategory\n      comments\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewedApplicantsByUserId($userId: ID!) {\n  interviewedApplicantsByUserId(userId: $userId) {\n    applicantRecordId\n    interviewStatus\n    applicantFirstName\n    applicantLastName\n  }\n}"): (typeof documents)["query InterviewedApplicantsByUserId($userId: ID!) {\n  interviewedApplicantsByUserId(userId: $userId) {\n    applicantRecordId\n    interviewStatus\n    applicantFirstName\n    applicantLastName\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewedPairingsByUserId($userId: ID!) {\n  interviewedPairingsByUserId(userId: $userId) {\n    interviewedGroupId\n    interviewGroupStatus\n    groupMembers {\n      id\n      firstName\n      lastName\n      email\n      role\n      position\n      isArchived\n    }\n  }\n}"): (typeof documents)["query InterviewedPairingsByUserId($userId: ID!) {\n  interviewedPairingsByUserId(userId: $userId) {\n    interviewedGroupId\n    interviewGroupStatus\n    groupMembers {\n      id\n      firstName\n      lastName\n      email\n      role\n      position\n      isArchived\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query InterviewersByGroupId($groupId: ID!) {\n  interviewersByGroupId(groupId: $groupId) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n  }\n}"): (typeof documents)["query InterviewersByGroupId($groupId: ID!) {\n  interviewersByGroupId(groupId: $groupId) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query IsAuthorizedByRole($accessToken: String!, $roles: [Role!]!) {\n  isAuthorizedByRole(accessToken: $accessToken, roles: $roles)\n}"): (typeof documents)["query IsAuthorizedByRole($accessToken: String!, $roles: [Role!]!) {\n  isAuthorizedByRole(accessToken: $accessToken, roles: $roles)\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation Login($email: String!, $password: String!) {\n  login(email: $email, password: $password) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n    accessToken\n  }\n}"): (typeof documents)["mutation Login($email: String!, $password: String!) {\n  login(email: $email, password: $password) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n    accessToken\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation LoginWithGoogle($idToken: String!) {\n  loginWithGoogle(idToken: $idToken) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n    accessToken\n    refreshToken\n  }\n}"): (typeof documents)["mutation LoginWithGoogle($idToken: String!) {\n  loginWithGoogle(idToken: $idToken) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n    accessToken\n    refreshToken\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation Logout($userId: ID!) {\n  logout(userId: $userId)\n}"): (typeof documents)["mutation Logout($userId: ID!) {\n  logout(userId: $userId)\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query MembersDashboard($pageNumber: Int!, $resultsPerPage: Int!, $filters: MembersDashboardFilters) {\n  membersDashboard(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    filters: $filters\n  ) {\n    id\n    firstName\n    lastName\n    role\n    team\n    joined\n    isArchived\n  }\n}"): (typeof documents)["query MembersDashboard($pageNumber: Int!, $resultsPerPage: Int!, $filters: MembersDashboardFilters) {\n  membersDashboard(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    filters: $filters\n  ) {\n    id\n    firstName\n    lastName\n    role\n    team\n    joined\n    isArchived\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query MembersDashboardCount($filters: MembersDashboardFilters) {\n  membersDashboardCount(filters: $filters)\n}"): (typeof documents)["query MembersDashboardCount($filters: MembersDashboardFilters) {\n  membersDashboardCount(filters: $filters)\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query MembersDashboardFilterOptions {\n  membersDashboardFilterOptions {\n    positions {\n      value\n      label\n    }\n    activeTeams {\n      value\n      label\n    }\n    statuses {\n      value\n      label\n    }\n  }\n}"): (typeof documents)["query MembersDashboardFilterOptions {\n  membersDashboardFilterOptions {\n    positions {\n      value\n      label\n    }\n    activeTeams {\n      value\n      label\n    }\n    statuses {\n      value\n      label\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query MembersDashboardSidePanel($userId: ID!) {\n  membersDashboardSidePanel(userId: $userId) {\n    id\n    firstName\n    lastName\n    role\n    team\n    joined\n    isArchived\n    pastTeams {\n      team\n      role\n      term\n    }\n  }\n}"): (typeof documents)["query MembersDashboardSidePanel($userId: ID!) {\n  membersDashboardSidePanel(userId: $userId) {\n    id\n    firstName\n    lastName\n    role\n    team\n    joined\n    isArchived\n    pastTeams {\n      team\n      role\n      term\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query Positions($isArchived: Boolean) {\n  positions(isArchived: $isArchived) {\n    title\n    isArchived\n  }\n}"): (typeof documents)["query Positions($isArchived: Boolean) {\n  positions(isArchived: $isArchived) {\n    title\n    isArchived\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query Projects($isArchived: Boolean) {\n  projects(isArchived: $isArchived) {\n    id\n    projectName\n    isArchived\n  }\n}"): (typeof documents)["query Projects($isArchived: Boolean) {\n  projects(isArchived: $isArchived) {\n    id\n    projectName\n    isArchived\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation ReassignInterviewer($applicantRecordId: ID!, $oldInterviewerId: ID!, $newInterviewerId: ID!) {\n  reassignInterviewer(\n    applicantRecordId: $applicantRecordId\n    oldInterviewerId: $oldInterviewerId\n    newInterviewerId: $newInterviewerId\n  ) {\n    interviewedApplicantRecordId\n    interviewerId\n    groupId\n  }\n}"): (typeof documents)["mutation ReassignInterviewer($applicantRecordId: ID!, $oldInterviewerId: ID!, $newInterviewerId: ID!) {\n  reassignInterviewer(\n    applicantRecordId: $applicantRecordId\n    oldInterviewerId: $oldInterviewerId\n    newInterviewerId: $newInterviewerId\n  ) {\n    interviewedApplicantRecordId\n    interviewerId\n    groupId\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation ReassignReviewer($applicantRecordId: ID!, $oldReviewerId: ID!, $newReviewerId: ID!) {\n  reassignReviewer(\n    applicantRecordId: $applicantRecordId\n    oldReviewerId: $oldReviewerId\n    newReviewerId: $newReviewerId\n  ) {\n    applicantRecordId\n    reviewerId\n    status\n  }\n}"): (typeof documents)["mutation ReassignReviewer($applicantRecordId: ID!, $oldReviewerId: ID!, $newReviewerId: ID!) {\n  reassignReviewer(\n    applicantRecordId: $applicantRecordId\n    oldReviewerId: $oldReviewerId\n    newReviewerId: $newReviewerId\n  ) {\n    applicantRecordId\n    reviewerId\n    status\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation Refresh($refreshToken: String!) {\n  refresh(refreshToken: $refreshToken)\n}"): (typeof documents)["mutation Refresh($refreshToken: String!) {\n  refresh(refreshToken: $refreshToken)\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation ReportInterviewConflict($interviewedApplicantRecordId: ID!, $interviewerId: ID!, $interviewHasConflict: InterviewConflict!) {\n  reportInterviewConflict(\n    interviewedApplicantRecordId: $interviewedApplicantRecordId\n    interviewerId: $interviewerId\n    interviewHasConflict: $interviewHasConflict\n  ) {\n    id\n    status\n  }\n}"): (typeof documents)["mutation ReportInterviewConflict($interviewedApplicantRecordId: ID!, $interviewerId: ID!, $interviewHasConflict: InterviewConflict!) {\n  reportInterviewConflict(\n    interviewedApplicantRecordId: $interviewedApplicantRecordId\n    interviewerId: $interviewerId\n    interviewHasConflict: $interviewHasConflict\n  ) {\n    id\n    status\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation ReportReviewConflict($applicantRecordId: ID!, $reviewerId: ID!) {\n  reportReviewConflict(\n    applicantRecordId: $applicantRecordId\n    reviewerId: $reviewerId\n  ) {\n    applicantRecordId\n    reviewerId\n    status\n    score\n    reviewerHasConflict\n  }\n}"): (typeof documents)["mutation ReportReviewConflict($applicantRecordId: ID!, $reviewerId: ID!) {\n  reportReviewConflict(\n    applicantRecordId: $applicantRecordId\n    reviewerId: $reviewerId\n  ) {\n    applicantRecordId\n    reviewerId\n    status\n    score\n    reviewerHasConflict\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query ReviewDashboard($pageNumber: Int!, $resultsPerPage: Int!, $sortBy: ReviewDashboardSortBy, $sortAscending: Boolean, $filters: ReviewDashboardFilters, $view: DashboardView) {\n  reviewDashboard(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    sortBy: $sortBy\n    sortAscending: $sortAscending\n    filters: $filters\n    view: $view\n  ) {\n    applicantRecordId\n    firstName\n    lastName\n    position\n    timesApplied\n    applicationStatus\n    choice\n    reviewers {\n      userInfo {\n        id\n        firstName\n        lastName\n        email\n        position\n        role\n        isArchived\n      }\n      reviewerHasConflict\n    }\n    totalScore\n    isApplicantFlagged\n    hasRoleConflict\n  }\n}"): (typeof documents)["query ReviewDashboard($pageNumber: Int!, $resultsPerPage: Int!, $sortBy: ReviewDashboardSortBy, $sortAscending: Boolean, $filters: ReviewDashboardFilters, $view: DashboardView) {\n  reviewDashboard(\n    pageNumber: $pageNumber\n    resultsPerPage: $resultsPerPage\n    sortBy: $sortBy\n    sortAscending: $sortAscending\n    filters: $filters\n    view: $view\n  ) {\n    applicantRecordId\n    firstName\n    lastName\n    position\n    timesApplied\n    applicationStatus\n    choice\n    reviewers {\n      userInfo {\n        id\n        firstName\n        lastName\n        email\n        position\n        role\n        isArchived\n      }\n      reviewerHasConflict\n    }\n    totalScore\n    isApplicantFlagged\n    hasRoleConflict\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query ReviewDashboardApplicantRecordIds($sortBy: ReviewDashboardSortBy, $sortAscending: Boolean, $filters: ReviewDashboardFilters) {\n  reviewDashboardApplicantRecordIds(\n    sortBy: $sortBy\n    sortAscending: $sortAscending\n    filters: $filters\n  )\n}"): (typeof documents)["query ReviewDashboardApplicantRecordIds($sortBy: ReviewDashboardSortBy, $sortAscending: Boolean, $filters: ReviewDashboardFilters) {\n  reviewDashboardApplicantRecordIds(\n    sortBy: $sortBy\n    sortAscending: $sortAscending\n    filters: $filters\n  )\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query ReviewDashboardCSV {\n  reviewDashboardCSV\n}"): (typeof documents)["query ReviewDashboardCSV {\n  reviewDashboardCSV\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query ReviewDashboardCounts($filters: ReviewDashboardFilters) {\n  reviewDashboardCounts(filters: $filters) {\n    all\n    shortlisted\n    conflicts\n  }\n}"): (typeof documents)["query ReviewDashboardCounts($filters: ReviewDashboardFilters) {\n  reviewDashboardCounts(filters: $filters) {\n    all\n    shortlisted\n    conflicts\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query ReviewDashboardSidePanel($applicantRecordId: ID!) {\n  reviewDashboardSidePanel(applicantRecordId: $applicantRecordId) {\n    firstName\n    lastName\n    position\n    program\n    academicYear\n    resumeUrl\n    applicationStatus\n    skillCategory\n    shortlistedForInterview\n    isApplicantFlagged\n    hasRoleConflict\n    reviewDetails {\n      reviewStatus\n      reviewer {\n        id\n        firstName\n        lastName\n      }\n      review {\n        passionFSG\n        teamPlayer\n        desireToLearn\n        skill\n        skillCategory\n        comments\n      }\n    }\n  }\n}"): (typeof documents)["query ReviewDashboardSidePanel($applicantRecordId: ID!) {\n  reviewDashboardSidePanel(applicantRecordId: $applicantRecordId) {\n    firstName\n    lastName\n    position\n    program\n    academicYear\n    resumeUrl\n    applicationStatus\n    skillCategory\n    shortlistedForInterview\n    isApplicantFlagged\n    hasRoleConflict\n    reviewDetails {\n      reviewStatus\n      reviewer {\n        id\n        firstName\n        lastName\n      }\n      review {\n        passionFSG\n        teamPlayer\n        desireToLearn\n        skill\n        skillCategory\n        comments\n      }\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query ReviewedApplicantRecordsByApplicantRecordId($applicantRecordId: ID!) {\n  reviewedApplicantRecordsByApplicantRecordId(\n    applicantRecordId: $applicantRecordId\n  ) {\n    applicantRecord {\n      id\n      position\n      combinedReviewScore\n    }\n    reviewedApplicantRecords {\n      reviewer {\n        id\n        firstName\n        lastName\n        email\n        role\n        position\n        isArchived\n      }\n      reviewedApplicantRecord {\n        review {\n          passionFSG\n          teamPlayer\n          desireToLearn\n          skill\n          skillCategory\n          comments\n        }\n        status\n        score\n        reviewerHasConflict\n      }\n    }\n  }\n}"): (typeof documents)["query ReviewedApplicantRecordsByApplicantRecordId($applicantRecordId: ID!) {\n  reviewedApplicantRecordsByApplicantRecordId(\n    applicantRecordId: $applicantRecordId\n  ) {\n    applicantRecord {\n      id\n      position\n      combinedReviewScore\n    }\n    reviewedApplicantRecords {\n      reviewer {\n        id\n        firstName\n        lastName\n        email\n        role\n        position\n        isArchived\n      }\n      reviewedApplicantRecord {\n        review {\n          passionFSG\n          teamPlayer\n          desireToLearn\n          skill\n          skillCategory\n          comments\n        }\n        status\n        score\n        reviewerHasConflict\n      }\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query ReviewedApplicantsByUserId($userId: ID!) {\n  reviewedApplicantsByUserId(userId: $userId) {\n    applicantRecordId\n    reviewStatus\n    applicantFirstName\n    applicantLastName\n  }\n}"): (typeof documents)["query ReviewedApplicantsByUserId($userId: ID!) {\n  reviewedApplicantsByUserId(userId: $userId) {\n    applicantRecordId\n    reviewStatus\n    applicantFirstName\n    applicantLastName\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation SendOfferEmails($ids: [ID!]!) {\n  sendOfferEmails(ids: $ids) {\n    sent\n    failed {\n      to\n      error\n    }\n  }\n}"): (typeof documents)["mutation SendOfferEmails($ids: [ID!]!) {\n  sendOfferEmails(ids: $ids) {\n    sent\n    failed {\n      to\n      error\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation SendRejectionEmails($ids: [ID!]!) {\n  sendRejectionEmails(ids: $ids) {\n    sent\n    failed {\n      to\n      error\n    }\n  }\n}"): (typeof documents)["mutation SendRejectionEmails($ids: [ID!]!) {\n  sendRejectionEmails(ids: $ids) {\n    sent\n    failed {\n      to\n      error\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation SubmitInterviewScores($interviewedApplicantRecordId: ID!, $interviewJson: InterviewInput!) {\n  submitInterviewScores(\n    interviewedApplicantRecordId: $interviewedApplicantRecordId\n    interviewJson: $interviewJson\n  ) {\n    id\n    score\n    status\n    interviewJson {\n      passionFSG\n      teamPlayer\n      desireToLearn\n      skill\n      skillCategory\n      comments\n    }\n  }\n}"): (typeof documents)["mutation SubmitInterviewScores($interviewedApplicantRecordId: ID!, $interviewJson: InterviewInput!) {\n  submitInterviewScores(\n    interviewedApplicantRecordId: $interviewedApplicantRecordId\n    interviewJson: $interviewJson\n  ) {\n    id\n    score\n    status\n    interviewJson {\n      passionFSG\n      teamPlayer\n      desireToLearn\n      skill\n      skillCategory\n      comments\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query TeamsDashboard($isArchived: Boolean) {\n  teamsDashboard(isArchived: $isArchived) {\n    id\n    projectName\n    isArchived\n    members {\n      id\n      firstName\n      lastName\n      role\n      joined\n      termsOnProject\n      isArchived\n    }\n  }\n}"): (typeof documents)["query TeamsDashboard($isArchived: Boolean) {\n  teamsDashboard(isArchived: $isArchived) {\n    id\n    projectName\n    isArchived\n    members {\n      id\n      firstName\n      lastName\n      role\n      joined\n      termsOnProject\n      isArchived\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation UpdateAdminComment($id: ID!, $adminComment: UpdateAdminCommentDTO!) {\n  updateAdminComment(id: $id, adminComment: $adminComment) {\n    id\n    userId\n    applicantRecordId\n    comment\n    createdAt\n    updatedAt\n  }\n}"): (typeof documents)["mutation UpdateAdminComment($id: ID!, $adminComment: UpdateAdminCommentDTO!) {\n  updateAdminComment(id: $id, adminComment: $adminComment) {\n    id\n    userId\n    applicantRecordId\n    comment\n    createdAt\n    updatedAt\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation UpdateApplicantRecordIsApplicantFlagged($id: ID!, $flagValue: Boolean!) {\n  updateApplicantRecordIsApplicantFlagged(id: $id, flagValue: $flagValue) {\n    id\n    isApplicantFlagged\n  }\n}"): (typeof documents)["mutation UpdateApplicantRecordIsApplicantFlagged($id: ID!, $flagValue: Boolean!) {\n  updateApplicantRecordIsApplicantFlagged(id: $id, flagValue: $flagValue) {\n    id\n    isApplicantFlagged\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation UpdateApplicantRecordShortlistedForInterview($id: ID!, $shortlistedValue: Boolean!) {\n  updateApplicantRecordShortlistedForInterview(\n    id: $id\n    shortlistedValue: $shortlistedValue\n  ) {\n    id\n    isShortlistedForInterview\n  }\n}"): (typeof documents)["mutation UpdateApplicantRecordShortlistedForInterview($id: ID!, $shortlistedValue: Boolean!) {\n  updateApplicantRecordShortlistedForInterview(\n    id: $id\n    shortlistedValue: $shortlistedValue\n  ) {\n    id\n    isShortlistedForInterview\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation UpdateApplicantRecordStatus($id: ID!, $status: ApplicationStatus!) {\n  updateApplicantRecordStatus(id: $id, status: $status) {\n    id\n    status\n  }\n}"): (typeof documents)["mutation UpdateApplicantRecordStatus($id: ID!, $status: ApplicationStatus!) {\n  updateApplicantRecordStatus(id: $id, status: $status) {\n    id\n    status\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation UpdateInterviewGroup($groupId: ID!, $interviewGroup: UpdateInterviewGroupDTO!) {\n  updateInterviewGroup(groupId: $groupId, interviewGroup: $interviewGroup) {\n    id\n    schedulingLink\n    status\n  }\n}"): (typeof documents)["mutation UpdateInterviewGroup($groupId: ID!, $interviewGroup: UpdateInterviewGroupDTO!) {\n  updateInterviewGroup(groupId: $groupId, interviewGroup: $interviewGroup) {\n    id\n    schedulingLink\n    status\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation UpdateInterviewGroupSchedulingLink($groupId: ID!, $schedulingLink: String!) {\n  updateInterviewGroupSchedulingLink(\n    groupId: $groupId\n    schedulingLink: $schedulingLink\n  ) {\n    id\n    schedulingLink\n    status\n  }\n}"): (typeof documents)["mutation UpdateInterviewGroupSchedulingLink($groupId: ID!, $schedulingLink: String!) {\n  updateInterviewGroupSchedulingLink(\n    groupId: $groupId\n    schedulingLink: $schedulingLink\n  ) {\n    id\n    schedulingLink\n    status\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation UpdateReviewedApplicantRecord($applicantRecordId: ID!, $reviewerId: ID!, $reviewedApplicantRecord: UpdateReviewedApplicantRecordDTO!) {\n  updateReviewedApplicantRecord(\n    applicantRecordId: $applicantRecordId\n    reviewerId: $reviewerId\n    reviewedApplicantRecord: $reviewedApplicantRecord\n  ) {\n    applicantRecordId\n    reviewerId\n    status\n    score\n    reviewerHasConflict\n  }\n}"): (typeof documents)["mutation UpdateReviewedApplicantRecord($applicantRecordId: ID!, $reviewerId: ID!, $reviewedApplicantRecord: UpdateReviewedApplicantRecordDTO!) {\n  updateReviewedApplicantRecord(\n    applicantRecordId: $applicantRecordId\n    reviewerId: $reviewerId\n    reviewedApplicantRecord: $reviewedApplicantRecord\n  ) {\n    applicantRecordId\n    reviewerId\n    status\n    score\n    reviewerHasConflict\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation UploadInterviewNotes($interviewedApplicantRecordId: ID!, $file: Upload!) {\n  uploadInterviewNotes(\n    interviewedApplicantRecordId: $interviewedApplicantRecordId\n    file: $file\n  ) {\n    fileId\n    fileName\n    signedUrl\n  }\n}"): (typeof documents)["mutation UploadInterviewNotes($interviewedApplicantRecordId: ID!, $file: Upload!) {\n  uploadInterviewNotes(\n    interviewedApplicantRecordId: $interviewedApplicantRecordId\n    file: $file\n  ) {\n    fileId\n    fileName\n    signedUrl\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query UsersByPosition($position: String!) {\n  usersByPosition(position: $position) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n  }\n}"): (typeof documents)["query UsersByPosition($position: String!) {\n  usersByPosition(position: $position) {\n    id\n    firstName\n    lastName\n    email\n    role\n    position\n    isArchived\n  }\n}"];

export function gql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;