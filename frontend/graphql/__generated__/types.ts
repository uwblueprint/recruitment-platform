export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Upload: { input: File; output: File; }
};

export type AdminCommentDto = {
  __typename?: 'AdminCommentDTO';
  applicantRecordId: Scalars['ID']['output'];
  comment: Scalars['String']['output'];
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  updatedAt: Scalars['String']['output'];
  userId: Scalars['ID']['output'];
};

export type AdvanceTermCycleInput = {
  expectedStep: Scalars['Int']['input'];
  interviewEnd?: InputMaybe<Scalars['String']['input']>;
  interviewStart?: InputMaybe<Scalars['String']['input']>;
  position: Scalars['String']['input'];
  term: Scalars['String']['input'];
};

export type ApplicantRecordDto = {
  __typename?: 'ApplicantRecordDTO';
  applicantId: Scalars['ID']['output'];
  choice: Scalars['Int']['output'];
  combinedReviewScore?: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  isApplicantFlagged: Scalars['Boolean']['output'];
  isShortlistedForInterview: Scalars['Boolean']['output'];
  position: Scalars['String']['output'];
  roleSpecificQuestions: Array<ShortAnswerQuestion>;
  skillCategory?: Maybe<SkillCategory>;
  status: ApplicationStatus;
};

export type ApplicantRecordWithReviewersDto = {
  __typename?: 'ApplicantRecordWithReviewersDTO';
  applicantRecord: ApplicantRecordDto;
  reviewedApplicantRecords: Array<ReviewedApplicantRecordWithReviewerDto>;
};

export type ApplicationDto = {
  __typename?: 'ApplicationDTO';
  academicOrCoop: Scalars['String']['output'];
  academicYear: Scalars['String']['output'];
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  heardFrom: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  lastName: Scalars['String']['output'];
  locationPreference: Scalars['String']['output'];
  program: Scalars['String']['output'];
  pronouns: Scalars['String']['output'];
  pronounsSpecified: Scalars['String']['output'];
  resumeUrl: Scalars['String']['output'];
  roleSpecificQuestions: Array<ShortAnswerQuestion>;
  shortAnswerQuestions: Array<ShortAnswerQuestion>;
  status: ApplicationStatus;
  term: Scalars['String']['output'];
  timesApplied: Scalars['String']['output'];
};

export enum ApplicationStatus {
  Applied = 'APPLIED',
  Interviewed = 'INTERVIEWED',
  InReview = 'IN_REVIEW',
  Offered = 'OFFERED',
  Rejected = 'REJECTED',
  Reviewed = 'REVIEWED',
  Selected = 'SELECTED'
}

export type AuthDto = {
  __typename?: 'AuthDTO';
  accessToken: Scalars['String']['output'];
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isArchived: Scalars['Boolean']['output'];
  lastName: Scalars['String']['output'];
  position?: Maybe<Scalars['String']['output']>;
  refreshToken: Scalars['String']['output'];
  role: Role;
};

export type CreateAdminCommentDto = {
  applicantRecordId: Scalars['ID']['input'];
  comment: Scalars['String']['input'];
  userId: Scalars['ID']['input'];
};

export type CreateInterviewDelegationDto = {
  groupId: Scalars['ID']['input'];
  interviewedApplicantRecordId: Scalars['ID']['input'];
  interviewerId: Scalars['ID']['input'];
};

export type CreateInterviewGroupDto = {
  schedulingLink?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<InterviewGroupStatus>;
};

export type CreateInterviewedApplicantRecordDto = {
  applicantRecordId: Scalars['ID']['input'];
};

export type CreateReviewedApplicantRecordDto = {
  applicantRecordId: Scalars['ID']['input'];
  reviewerId: Scalars['ID']['input'];
  status: ReviewStatus;
};

export type CreateUserDto = {
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  isArchived: Scalars['Boolean']['input'];
  lastName: Scalars['String']['input'];
  password: Scalars['String']['input'];
  position?: InputMaybe<Scalars['String']['input']>;
  role: Role;
};

export type DashboardFilterOptionsDto = {
  __typename?: 'DashboardFilterOptionsDTO';
  applicationStatuses: Array<FilterOption>;
  bookmarked: Array<FilterOption>;
  positions: Array<FilterOption>;
  scoreRanges: Array<FilterOption>;
  skillCategories: Array<FilterOption>;
  years: Array<FilterOption>;
};

export enum DashboardView {
  All = 'ALL',
  Conflicts = 'CONFLICTS',
  Shortlisted = 'SHORTLISTED'
}

export type DepartmentDto = {
  __typename?: 'DepartmentDTO';
  name: Scalars['String']['output'];
  slug: Scalars['String']['output'];
};

export type EntityRequestDto = {
  boolField: Scalars['Boolean']['input'];
  contentType?: InputMaybe<Scalars['String']['input']>;
  enumField: Enum;
  filePath?: InputMaybe<Scalars['String']['input']>;
  intField: Scalars['Int']['input'];
  stringArrayField: Array<InputMaybe<Scalars['String']['input']>>;
  stringField: Scalars['String']['input'];
};

export type EntityResponseDto = {
  __typename?: 'EntityResponseDTO';
  boolField: Scalars['Boolean']['output'];
  enumField: Enum;
  fileName?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  intField: Scalars['Int']['output'];
  stringArrayField: Array<Maybe<Scalars['String']['output']>>;
  stringField: Scalars['String']['output'];
};

export enum Enum {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D'
}

export type FilterOption = {
  __typename?: 'FilterOption';
  label: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

export type Interview = {
  __typename?: 'Interview';
  comments?: Maybe<Scalars['String']['output']>;
  desireToLearn?: Maybe<Scalars['Int']['output']>;
  passionFSG?: Maybe<Scalars['Int']['output']>;
  skill?: Maybe<Scalars['Int']['output']>;
  skillCategory?: Maybe<SkillCategory>;
  teamPlayer?: Maybe<Scalars['Int']['output']>;
};

export enum InterviewConflict {
  ApplicantConflict = 'APPLICANT_CONFLICT',
  ApplicantNoResponse = 'APPLICANT_NO_RESPONSE',
  CannotAttend = 'CANNOT_ATTEND',
  PartnerNoResponse = 'PARTNER_NO_RESPONSE'
}

export type InterviewDashboardCountsDto = {
  __typename?: 'InterviewDashboardCountsDTO';
  all: Scalars['Int']['output'];
  conflicts: Scalars['Int']['output'];
  shortlisted: Scalars['Int']['output'];
};

export type InterviewDashboardFilters = {
  applicationStatuses?: InputMaybe<Array<ApplicationStatus>>;
  bookmarked?: InputMaybe<Scalars['Boolean']['input']>;
  department?: InputMaybe<Scalars['String']['input']>;
  positions?: InputMaybe<Array<Scalars['String']['input']>>;
  scoreRanges?: InputMaybe<Array<Scalars['String']['input']>>;
  search?: InputMaybe<Scalars['String']['input']>;
  skillCategories?: InputMaybe<Array<SkillCategory>>;
  years?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type InterviewDashboardInterviewerDto = {
  __typename?: 'InterviewDashboardInterviewerDTO';
  interviewHasConflict?: Maybe<InterviewConflict>;
  userInfo: UserDto;
};

export type InterviewDashboardRowDto = {
  __typename?: 'InterviewDashboardRowDTO';
  applicantRecordId: Scalars['ID']['output'];
  applicationStatus: ApplicationStatus;
  firstName: Scalars['String']['output'];
  hasRoleConflict: Scalars['Boolean']['output'];
  interviewScore?: Maybe<Scalars['Int']['output']>;
  interviewers: Array<InterviewDashboardInterviewerDto>;
  isApplicantFlagged: Scalars['Boolean']['output'];
  lastName: Scalars['String']['output'];
  position: Scalars['String']['output'];
};

export type InterviewDashboardSidePanelDto = {
  __typename?: 'InterviewDashboardSidePanelDTO';
  applicationStatus: ApplicationStatus;
  firstName: Scalars['String']['output'];
  hasRoleConflict: Scalars['Boolean']['output'];
  interview?: Maybe<Interview>;
  interviewDate?: Maybe<Scalars['String']['output']>;
  interviewScore?: Maybe<Scalars['Int']['output']>;
  interviewStatus?: Maybe<InterviewStatus>;
  interviewedApplicantRecordId?: Maybe<Scalars['ID']['output']>;
  interviewers: Array<UserDto>;
  isApplicantFlagged: Scalars['Boolean']['output'];
  isShortlistedForOffer: Scalars['Boolean']['output'];
  lastName: Scalars['String']['output'];
  position: Scalars['String']['output'];
  program: Scalars['String']['output'];
  resumeUrl: Scalars['String']['output'];
  skillCategory?: Maybe<SkillCategory>;
  term: Scalars['String']['output'];
};

export enum InterviewDashboardSortBy {
  ApplicationStatus = 'APPLICATION_STATUS',
  FirstName = 'FIRST_NAME',
  Interviewer_1 = 'INTERVIEWER_1',
  Interviewer_2 = 'INTERVIEWER_2',
  InterviewScore = 'INTERVIEW_SCORE',
  LastName = 'LAST_NAME',
  Position = 'POSITION'
}

export type InterviewDelegationDto = {
  __typename?: 'InterviewDelegationDTO';
  groupId: Scalars['ID']['output'];
  interviewHasConflict?: Maybe<InterviewConflict>;
  interviewedApplicantRecordId: Scalars['ID']['output'];
  interviewerId: Scalars['ID']['output'];
};

export type InterviewGroupDto = {
  __typename?: 'InterviewGroupDTO';
  id: Scalars['ID']['output'];
  schedulingLink?: Maybe<Scalars['String']['output']>;
  status: InterviewGroupStatus;
};

export enum InterviewGroupStatus {
  AvailabilityPending = 'AVAILABILITY_PENDING',
  InvitesSent = 'INVITES_SENT',
  ReadyToInterview = 'READY_TO_INTERVIEW'
}

export type InterviewInput = {
  comments?: InputMaybe<Scalars['String']['input']>;
  desireToLearn?: InputMaybe<Scalars['Int']['input']>;
  passionFSG?: InputMaybe<Scalars['Int']['input']>;
  skill?: InputMaybe<Scalars['Int']['input']>;
  skillCategory?: InputMaybe<SkillCategory>;
  teamPlayer?: InputMaybe<Scalars['Int']['input']>;
};

export type InterviewInviteDto = {
  __typename?: 'InterviewInviteDTO';
  id: Scalars['ID']['output'];
  interviewees: Array<InterviewInviteeDto>;
  interviewers: Array<UserDto>;
  position: Scalars['String']['output'];
  schedulingLink?: Maybe<Scalars['String']['output']>;
  status: InterviewGroupStatus;
};

export type InterviewInviteeDto = {
  __typename?: 'InterviewInviteeDTO';
  firstName: Scalars['String']['output'];
  lastName: Scalars['String']['output'];
  position: Scalars['String']['output'];
};

export type InterviewInvitesCountsDto = {
  __typename?: 'InterviewInvitesCountsDTO';
  ready: Scalars['Int']['output'];
  sent: Scalars['Int']['output'];
};

export type InterviewInvitesFilters = {
  positions?: InputMaybe<Array<Scalars['String']['input']>>;
  search?: InputMaybe<Scalars['String']['input']>;
};

export type InterviewNotes = {
  __typename?: 'InterviewNotes';
  fileId: Scalars['ID']['output'];
  fileName: Scalars['String']['output'];
  signedUrl: Scalars['String']['output'];
};

export type InterviewPairingsDto = {
  __typename?: 'InterviewPairingsDTO';
  groupMembers: Array<UserDto>;
  interviewGroupStatus: InterviewGroupStatus;
  interviewedGroupId: Scalars['ID']['output'];
};

export enum InterviewStatus {
  Complete = 'COMPLETE',
  ConflictReported = 'CONFLICT_REPORTED',
  InProgress = 'IN_PROGRESS',
  NeedsReview = 'NEEDS_REVIEW'
}

export type InterviewUnmatchedApplicantsByPositionDto = {
  __typename?: 'InterviewUnmatchedApplicantsByPositionDTO';
  applicants: Array<UnmatchedApplicantDto>;
  position: Scalars['String']['output'];
};

export type InterviewedApplicantRecord = {
  __typename?: 'InterviewedApplicantRecord';
  applicantRecordId: Scalars['ID']['output'];
  id: Scalars['ID']['output'];
  interviewDate?: Maybe<Scalars['String']['output']>;
  interviewJson?: Maybe<Interview>;
  interviewNotesId?: Maybe<Scalars['String']['output']>;
  score?: Maybe<Scalars['Int']['output']>;
  status: InterviewStatus;
};

export type InterviewedApplicantsDto = {
  __typename?: 'InterviewedApplicantsDTO';
  applicantFirstName: Scalars['String']['output'];
  applicantLastName: Scalars['String']['output'];
  applicantRecordId: Scalars['ID']['output'];
  interviewStatus: InterviewStatus;
};

export type MemberPastTeamDto = {
  __typename?: 'MemberPastTeamDTO';
  role: Scalars['String']['output'];
  team?: Maybe<Scalars['String']['output']>;
  term: Scalars['String']['output'];
};

export type MembersDashboardRowDto = {
  __typename?: 'MembersDashboardRowDTO';
  firstName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isArchived: Scalars['Boolean']['output'];
  joined?: Maybe<Scalars['String']['output']>;
  lastName: Scalars['String']['output'];
  role?: Maybe<Scalars['String']['output']>;
  team?: Maybe<Scalars['String']['output']>;
};

export type MembersDashboardSidePanelDto = {
  __typename?: 'MembersDashboardSidePanelDTO';
  firstName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isArchived: Scalars['Boolean']['output'];
  joined?: Maybe<Scalars['String']['output']>;
  lastName: Scalars['String']['output'];
  pastTeams: Array<MemberPastTeamDto>;
  role?: Maybe<Scalars['String']['output']>;
  team?: Maybe<Scalars['String']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  _empty?: Maybe<Scalars['String']['output']>;
  advanceTermCycle: TermCycleDto;
  bulkCreateInterviewDelegations: Array<InterviewDelegationDto>;
  bulkCreateInterviewGroups: Array<Maybe<InterviewGroupDto>>;
  bulkCreateReviewedApplicantRecord: Array<ReviewedApplicantRecordDto>;
  bulkDeleteInterviewGroupsByIds: Array<Maybe<InterviewGroupDto>>;
  bulkUpdateApplicantRecordsStatus: Array<ApplicantRecordDto>;
  cleanupTerm: Scalars['Int']['output'];
  createAdminComment: AdminCommentDto;
  createEntity: EntityResponseDto;
  createInterviewDelegation: InterviewDelegationDto;
  createInterviewGroup: InterviewGroupDto;
  createInterviewedApplicantRecord: InterviewedApplicantRecord;
  createReviewedApplicantRecord: ReviewedApplicantRecordDto;
  createSimpleEntity: SimpleEntityResponseDto;
  createUser: UserDto;
  delegateInterviewers: Array<InterviewDelegationDto>;
  delegateReviewers: Array<ReviewedApplicantRecordDto>;
  deleteAdminCommentById: AdminCommentDto;
  deleteEntity?: Maybe<Scalars['ID']['output']>;
  deleteInterviewDelegation: InterviewDelegationDto;
  deleteInterviewGroupById: InterviewGroupDto;
  deleteInterviewedApplicantRecordById: InterviewedApplicantRecord;
  deleteReviewedApplicantRecord: ReviewedApplicantRecordDto;
  deleteSimpleEntity?: Maybe<Scalars['ID']['output']>;
  deleteUserByEmail?: Maybe<Scalars['ID']['output']>;
  deleteUserById?: Maybe<Scalars['ID']['output']>;
  login: AuthDto;
  loginWithGoogle: AuthDto;
  logout?: Maybe<Scalars['ID']['output']>;
  populateApplicantRecords: PopulateApplicantRecordsResult;
  reassignInterviewer: InterviewDelegationDto;
  reassignReviewer: ReviewedApplicantRecordDto;
  refresh: Scalars['String']['output'];
  register: AuthDto;
  reportInterviewConflict: InterviewedApplicantRecord;
  reportReviewConflict: ReviewedApplicantRecordDto;
  resetPassword: Scalars['Boolean']['output'];
  sendOfferEmails: RejectionEmailResult;
  sendRejectionEmails: RejectionEmailResult;
  submitInterviewScores: InterviewedApplicantRecord;
  updateAdminComment: AdminCommentDto;
  updateApplicantRecordIsApplicantFlagged: ApplicantRecordDto;
  updateApplicantRecordShortlistedForInterview: ApplicantRecordDto;
  updateApplicantRecordStatus: ApplicantRecordDto;
  updateEntity: EntityResponseDto;
  updateInterviewDelegation: InterviewDelegationDto;
  updateInterviewGroup: InterviewGroupDto;
  updateInterviewGroupSchedulingLink: InterviewGroupDto;
  updateInterviewedApplicantRecord: InterviewedApplicantRecord;
  updateReviewedApplicantRecord: ReviewedApplicantRecordDto;
  updateSimpleEntity: SimpleEntityResponseDto;
  updateUser: UserDto;
  uploadInterviewNotes: InterviewNotes;
};


export type MutationAdvanceTermCycleArgs = {
  input: AdvanceTermCycleInput;
};


export type MutationBulkCreateInterviewDelegationsArgs = {
  delegations: Array<CreateInterviewDelegationDto>;
};


export type MutationBulkCreateInterviewGroupsArgs = {
  interviewGroups: Array<InputMaybe<CreateInterviewGroupDto>>;
};


export type MutationBulkCreateReviewedApplicantRecordArgs = {
  reviewedApplicantRecords: Array<CreateReviewedApplicantRecordDto>;
};


export type MutationBulkDeleteInterviewGroupsByIdsArgs = {
  interviewGroupIds: Array<InputMaybe<Scalars['ID']['input']>>;
};


export type MutationBulkUpdateApplicantRecordsStatusArgs = {
  ids: Array<Scalars['ID']['input']>;
  status: ApplicationStatus;
};


export type MutationCleanupTermArgs = {
  confirmation: Scalars['String']['input'];
  term: Scalars['String']['input'];
};


export type MutationCreateAdminCommentArgs = {
  adminComment: CreateAdminCommentDto;
};


export type MutationCreateEntityArgs = {
  entity: EntityRequestDto;
  file?: InputMaybe<Scalars['Upload']['input']>;
};


export type MutationCreateInterviewDelegationArgs = {
  interviewDelegation: CreateInterviewDelegationDto;
};


export type MutationCreateInterviewGroupArgs = {
  interviewGroup: CreateInterviewGroupDto;
};


export type MutationCreateInterviewedApplicantRecordArgs = {
  interviewedApplicantRecord: CreateInterviewedApplicantRecordDto;
};


export type MutationCreateReviewedApplicantRecordArgs = {
  reviewedApplicantRecord: CreateReviewedApplicantRecordDto;
};


export type MutationCreateSimpleEntityArgs = {
  entity: SimpleEntityRequestDto;
};


export type MutationCreateUserArgs = {
  user: CreateUserDto;
};


export type MutationDelegateInterviewersArgs = {
  positions: Array<Scalars['String']['input']>;
};


export type MutationDelegateReviewersArgs = {
  positions: Array<Scalars['String']['input']>;
};


export type MutationDeleteAdminCommentByIdArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteEntityArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteInterviewDelegationArgs = {
  interviewedApplicantRecordId: Scalars['ID']['input'];
  interviewerId: Scalars['ID']['input'];
};


export type MutationDeleteInterviewGroupByIdArgs = {
  groupId: Scalars['ID']['input'];
};


export type MutationDeleteInterviewedApplicantRecordByIdArgs = {
  interviewedApplicantRecordId: Scalars['ID']['input'];
};


export type MutationDeleteReviewedApplicantRecordArgs = {
  applicantRecordId: Scalars['ID']['input'];
  reviewerId: Scalars['ID']['input'];
};


export type MutationDeleteSimpleEntityArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteUserByEmailArgs = {
  email: Scalars['String']['input'];
};


export type MutationDeleteUserByIdArgs = {
  id: Scalars['ID']['input'];
};


export type MutationLoginArgs = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationLoginWithGoogleArgs = {
  idToken: Scalars['String']['input'];
};


export type MutationLogoutArgs = {
  userId: Scalars['ID']['input'];
};


export type MutationPopulateApplicantRecordsArgs = {
  term: Scalars['String']['input'];
};


export type MutationReassignInterviewerArgs = {
  applicantRecordId: Scalars['ID']['input'];
  newInterviewerId: Scalars['ID']['input'];
  oldInterviewerId: Scalars['ID']['input'];
};


export type MutationReassignReviewerArgs = {
  applicantRecordId: Scalars['ID']['input'];
  newReviewerId: Scalars['ID']['input'];
  oldReviewerId: Scalars['ID']['input'];
};


export type MutationRefreshArgs = {
  refreshToken: Scalars['String']['input'];
};


export type MutationRegisterArgs = {
  user: RegisterUserDto;
};


export type MutationReportInterviewConflictArgs = {
  interviewHasConflict: InterviewConflict;
  interviewedApplicantRecordId: Scalars['ID']['input'];
  interviewerId: Scalars['ID']['input'];
};


export type MutationReportReviewConflictArgs = {
  applicantRecordId: Scalars['ID']['input'];
  reviewerId: Scalars['ID']['input'];
};


export type MutationResetPasswordArgs = {
  email: Scalars['String']['input'];
};


export type MutationSendOfferEmailsArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type MutationSendRejectionEmailsArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type MutationSubmitInterviewScoresArgs = {
  interviewJson: InterviewInput;
  interviewedApplicantRecordId: Scalars['ID']['input'];
};


export type MutationUpdateAdminCommentArgs = {
  adminComment: UpdateAdminCommentDto;
  id: Scalars['ID']['input'];
};


export type MutationUpdateApplicantRecordIsApplicantFlaggedArgs = {
  flagValue: Scalars['Boolean']['input'];
  id: Scalars['ID']['input'];
};


export type MutationUpdateApplicantRecordShortlistedForInterviewArgs = {
  id: Scalars['ID']['input'];
  shortlistedValue: Scalars['Boolean']['input'];
};


export type MutationUpdateApplicantRecordStatusArgs = {
  id: Scalars['ID']['input'];
  status: ApplicationStatus;
};


export type MutationUpdateEntityArgs = {
  entity: EntityRequestDto;
  file?: InputMaybe<Scalars['Upload']['input']>;
  id: Scalars['ID']['input'];
};


export type MutationUpdateInterviewDelegationArgs = {
  interviewDelegation: UpdateInterviewDelegationDto;
  interviewedApplicantRecordId: Scalars['ID']['input'];
  interviewerId: Scalars['ID']['input'];
};


export type MutationUpdateInterviewGroupArgs = {
  groupId: Scalars['ID']['input'];
  interviewGroup: UpdateInterviewGroupDto;
};


export type MutationUpdateInterviewGroupSchedulingLinkArgs = {
  groupId: Scalars['ID']['input'];
  schedulingLink: Scalars['String']['input'];
};


export type MutationUpdateInterviewedApplicantRecordArgs = {
  interviewedApplicantRecord: UpdateInterviewedApplicantRecordDto;
  interviewedApplicantRecordId: Scalars['ID']['input'];
};


export type MutationUpdateReviewedApplicantRecordArgs = {
  applicantRecordId: Scalars['ID']['input'];
  reviewedApplicantRecord: UpdateReviewedApplicantRecordDto;
  reviewerId: Scalars['ID']['input'];
};


export type MutationUpdateSimpleEntityArgs = {
  entity: SimpleEntityRequestDto;
  id: Scalars['ID']['input'];
};


export type MutationUpdateUserArgs = {
  id: Scalars['ID']['input'];
  user: UpdateUserDto;
};


export type MutationUploadInterviewNotesArgs = {
  file: Scalars['Upload']['input'];
  interviewedApplicantRecordId: Scalars['ID']['input'];
};

export type PopulateApplicantRecordsResult = {
  __typename?: 'PopulateApplicantRecordsResult';
  applicantRecordsCreated: Scalars['Int']['output'];
  applicantsCreated: Scalars['Int']['output'];
  skippedExistingEmails: Array<Scalars['String']['output']>;
  term: Scalars['String']['output'];
};

export type PositionDto = {
  __typename?: 'PositionDTO';
  isArchived: Scalars['Boolean']['output'];
  title: Scalars['String']['output'];
};

export type ProjectDto = {
  __typename?: 'ProjectDTO';
  id: Scalars['ID']['output'];
  isArchived: Scalars['Boolean']['output'];
  projectName: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  _empty?: Maybe<Scalars['String']['output']>;
  adminCommentById: AdminCommentDto;
  adminCommentsByApplicantRecordId: Array<AdminCommentDto>;
  application: ApplicationDto;
  canAccessInterview: Scalars['Boolean']['output'];
  canAccessInterviewGroup: Scalars['Boolean']['output'];
  canReviewApplicant: Scalars['Boolean']['output'];
  dashboardFilterOptions: DashboardFilterOptionsDto;
  departments: Array<DepartmentDto>;
  entities: Array<EntityResponseDto>;
  entitiesCSV: Scalars['String']['output'];
  entity: EntityResponseDto;
  file: Scalars['String']['output'];
  interviewApplication: ApplicationDto;
  interviewDashboard: Array<InterviewDashboardRowDto>;
  interviewDashboardCounts: InterviewDashboardCountsDto;
  interviewDashboardSidePanel: InterviewDashboardSidePanelDto;
  interviewDelegation: InterviewDelegationDto;
  interviewGroup: InterviewGroupDto;
  interviewInvites: Array<InterviewInviteDto>;
  interviewInvitesCounts: InterviewInvitesCountsDto;
  interviewNotes?: Maybe<InterviewNotes>;
  interviewReviewDetails: ApplicantRecordWithReviewersDto;
  interviewUnmatchedApplicants: Array<InterviewUnmatchedApplicantsByPositionDto>;
  interviewedApplicantRecord: InterviewedApplicantRecord;
  interviewedApplicantRecordByApplicantRecordId: InterviewedApplicantRecord;
  interviewedApplicantsByUserId: Array<InterviewedApplicantsDto>;
  interviewedPairingsByUserId: Array<InterviewPairingsDto>;
  interviewersByGroupId: Array<UserDto>;
  isAuthorizedByRole: Scalars['Boolean']['output'];
  isAuthorizedToReview: Scalars['Boolean']['output'];
  membersDashboard: Array<MembersDashboardRowDto>;
  membersDashboardCount: Scalars['Int']['output'];
  membersDashboardSidePanel: MembersDashboardSidePanelDto;
  positions: Array<PositionDto>;
  projects: Array<ProjectDto>;
  reviewDashboard: Array<ReviewDashboardRowDto>;
  reviewDashboardApplicantRecordIds: Array<Scalars['ID']['output']>;
  reviewDashboardCSV: Scalars['String']['output'];
  reviewDashboardCounts: ReviewDashboardCountsDto;
  reviewDashboardSidePanel: ReviewDashboardSidePanelDto;
  reviewedApplicantRecord: ReviewedApplicantRecordDto;
  reviewedApplicantRecordsByApplicantRecordId: ApplicantRecordWithReviewersDto;
  reviewedApplicantsByUserId: Array<ReviewedApplicantsDto>;
  simpleEntities: Array<SimpleEntityResponseDto>;
  simpleEntitiesCSV: Scalars['String']['output'];
  simpleEntity: SimpleEntityResponseDto;
  teamsDashboard: Array<TeamsDashboardTeamDto>;
  termCycles: Array<TermCycleDto>;
  termSettingsTerms: Array<Scalars['String']['output']>;
  userByEmail: UserDto;
  userById: UserDto;
  users: Array<UserDto>;
  usersByPosition: Array<Maybe<UserDto>>;
  usersCSV: Scalars['String']['output'];
};


export type QueryAdminCommentByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryAdminCommentsByApplicantRecordIdArgs = {
  applicantRecordId: Scalars['ID']['input'];
};


export type QueryApplicationArgs = {
  applicantRecordId: Scalars['ID']['input'];
};


export type QueryCanAccessInterviewArgs = {
  applicantRecordId: Scalars['ID']['input'];
};


export type QueryCanAccessInterviewGroupArgs = {
  groupId: Scalars['ID']['input'];
};


export type QueryCanReviewApplicantArgs = {
  applicantRecordId: Scalars['ID']['input'];
};


export type QueryDashboardFilterOptionsArgs = {
  department?: InputMaybe<Scalars['String']['input']>;
};


export type QueryEntityArgs = {
  id: Scalars['ID']['input'];
};


export type QueryFileArgs = {
  fileUUID: Scalars['ID']['input'];
};


export type QueryInterviewApplicationArgs = {
  applicantRecordId: Scalars['ID']['input'];
};


export type QueryInterviewDashboardArgs = {
  filters?: InputMaybe<InterviewDashboardFilters>;
  pageNumber: Scalars['Int']['input'];
  resultsPerPage: Scalars['Int']['input'];
  sortAscending?: InputMaybe<Scalars['Boolean']['input']>;
  sortBy?: InputMaybe<InterviewDashboardSortBy>;
  view?: InputMaybe<DashboardView>;
};


export type QueryInterviewDashboardCountsArgs = {
  filters?: InputMaybe<InterviewDashboardFilters>;
};


export type QueryInterviewDashboardSidePanelArgs = {
  applicantRecordId: Scalars['ID']['input'];
};


export type QueryInterviewDelegationArgs = {
  interviewedApplicantRecordId: Scalars['ID']['input'];
  interviewerId: Scalars['ID']['input'];
};


export type QueryInterviewGroupArgs = {
  groupId: Scalars['ID']['input'];
};


export type QueryInterviewInvitesArgs = {
  filters?: InputMaybe<InterviewInvitesFilters>;
  pageNumber: Scalars['Int']['input'];
  resultsPerPage: Scalars['Int']['input'];
  status?: InputMaybe<Array<InterviewGroupStatus>>;
};


export type QueryInterviewInvitesCountsArgs = {
  filters?: InputMaybe<InterviewInvitesFilters>;
};


export type QueryInterviewNotesArgs = {
  interviewedApplicantRecordId: Scalars['ID']['input'];
};


export type QueryInterviewReviewDetailsArgs = {
  applicantRecordId: Scalars['ID']['input'];
};


export type QueryInterviewedApplicantRecordArgs = {
  interviewedApplicantRecordId: Scalars['ID']['input'];
};


export type QueryInterviewedApplicantRecordByApplicantRecordIdArgs = {
  applicantRecordId: Scalars['ID']['input'];
};


export type QueryInterviewedApplicantsByUserIdArgs = {
  userId: Scalars['ID']['input'];
};


export type QueryInterviewedPairingsByUserIdArgs = {
  userId: Scalars['ID']['input'];
};


export type QueryInterviewersByGroupIdArgs = {
  groupId: Scalars['ID']['input'];
};


export type QueryIsAuthorizedByRoleArgs = {
  accessToken: Scalars['String']['input'];
  roles: Array<Role>;
};


export type QueryIsAuthorizedToReviewArgs = {
  applicationId: Scalars['Int']['input'];
  reviewerUserId: Scalars['String']['input'];
};


export type QueryMembersDashboardArgs = {
  pageNumber: Scalars['Int']['input'];
  resultsPerPage: Scalars['Int']['input'];
};


export type QueryMembersDashboardSidePanelArgs = {
  userId: Scalars['ID']['input'];
};


export type QueryPositionsArgs = {
  isArchived?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryProjectsArgs = {
  isArchived?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryReviewDashboardArgs = {
  filters?: InputMaybe<ReviewDashboardFilters>;
  pageNumber: Scalars['Int']['input'];
  resultsPerPage: Scalars['Int']['input'];
  sortAscending?: InputMaybe<Scalars['Boolean']['input']>;
  sortBy?: InputMaybe<ReviewDashboardSortBy>;
  view?: InputMaybe<DashboardView>;
};


export type QueryReviewDashboardApplicantRecordIdsArgs = {
  filters?: InputMaybe<ReviewDashboardFilters>;
  sortAscending?: InputMaybe<Scalars['Boolean']['input']>;
  sortBy?: InputMaybe<ReviewDashboardSortBy>;
};


export type QueryReviewDashboardCountsArgs = {
  filters?: InputMaybe<ReviewDashboardFilters>;
};


export type QueryReviewDashboardSidePanelArgs = {
  applicantRecordId: Scalars['ID']['input'];
};


export type QueryReviewedApplicantRecordArgs = {
  applicantRecordId: Scalars['ID']['input'];
  reviewerId: Scalars['ID']['input'];
};


export type QueryReviewedApplicantRecordsByApplicantRecordIdArgs = {
  applicantRecordId: Scalars['ID']['input'];
};


export type QueryReviewedApplicantsByUserIdArgs = {
  userId: Scalars['ID']['input'];
};


export type QuerySimpleEntityArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTeamsDashboardArgs = {
  isArchived?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryTermCyclesArgs = {
  term: Scalars['String']['input'];
};


export type QueryUserByEmailArgs = {
  email: Scalars['String']['input'];
};


export type QueryUserByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryUsersByPositionArgs = {
  position: Scalars['String']['input'];
};

export type RegisterUserDto = {
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type RejectionEmailFailure = {
  __typename?: 'RejectionEmailFailure';
  error: Scalars['String']['output'];
  to: Scalars['String']['output'];
};

export type RejectionEmailResult = {
  __typename?: 'RejectionEmailResult';
  failed: Array<RejectionEmailFailure>;
  sent: Array<Scalars['String']['output']>;
};

export type Review = {
  __typename?: 'Review';
  comments?: Maybe<Scalars['String']['output']>;
  desireToLearn?: Maybe<Scalars['Int']['output']>;
  passionFSG?: Maybe<Scalars['Int']['output']>;
  skill?: Maybe<Scalars['Int']['output']>;
  skillCategory?: Maybe<SkillCategory>;
  teamPlayer?: Maybe<Scalars['Int']['output']>;
};

export type ReviewDashboardCountsDto = {
  __typename?: 'ReviewDashboardCountsDTO';
  all: Scalars['Int']['output'];
  conflicts: Scalars['Int']['output'];
  shortlisted: Scalars['Int']['output'];
};

export type ReviewDashboardFilters = {
  applicationStatuses?: InputMaybe<Array<ApplicationStatus>>;
  bookmarked?: InputMaybe<Scalars['Boolean']['input']>;
  department?: InputMaybe<Scalars['String']['input']>;
  positions?: InputMaybe<Array<Scalars['String']['input']>>;
  scoreRanges?: InputMaybe<Array<Scalars['String']['input']>>;
  search?: InputMaybe<Scalars['String']['input']>;
  skillCategories?: InputMaybe<Array<SkillCategory>>;
  years?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type ReviewDashboardReviewDetails = {
  __typename?: 'ReviewDashboardReviewDetails';
  review?: Maybe<Review>;
  reviewStatus: ReviewStatus;
  reviewer: UserDto;
};

export type ReviewDashboardReviewerDto = {
  __typename?: 'ReviewDashboardReviewerDTO';
  reviewerHasConflict: Scalars['Boolean']['output'];
  userInfo: UserDto;
};

export type ReviewDashboardRowDto = {
  __typename?: 'ReviewDashboardRowDTO';
  applicantRecordId: Scalars['ID']['output'];
  applicationStatus: ApplicationStatus;
  choice: Scalars['Int']['output'];
  firstName: Scalars['String']['output'];
  hasRoleConflict: Scalars['Boolean']['output'];
  isApplicantFlagged: Scalars['Boolean']['output'];
  lastName: Scalars['String']['output'];
  position: Scalars['String']['output'];
  reviewers: Array<ReviewDashboardReviewerDto>;
  timesApplied: Scalars['String']['output'];
  totalScore?: Maybe<Scalars['Int']['output']>;
};

export type ReviewDashboardSidePanelDto = {
  __typename?: 'ReviewDashboardSidePanelDTO';
  academicYear: Scalars['String']['output'];
  applicationStatus: ApplicationStatus;
  firstName: Scalars['String']['output'];
  hasRoleConflict: Scalars['Boolean']['output'];
  isApplicantFlagged: Scalars['Boolean']['output'];
  lastName: Scalars['String']['output'];
  position: Scalars['String']['output'];
  program: Scalars['String']['output'];
  resumeUrl: Scalars['String']['output'];
  reviewDetails: Array<ReviewDashboardReviewDetails>;
  shortlistedForInterview: Scalars['Boolean']['output'];
  skillCategory?: Maybe<SkillCategory>;
};

export enum ReviewDashboardSortBy {
  ApplicationStatus = 'APPLICATION_STATUS',
  Choice = 'CHOICE',
  FirstName = 'FIRST_NAME',
  LastName = 'LAST_NAME',
  Reviewer_1 = 'REVIEWER_1',
  Reviewer_2 = 'REVIEWER_2',
  TimesApplied = 'TIMES_APPLIED',
  TotalScore = 'TOTAL_SCORE'
}

export type ReviewInput = {
  comments?: InputMaybe<Scalars['String']['input']>;
  desireToLearn?: InputMaybe<Scalars['Int']['input']>;
  passionFSG?: InputMaybe<Scalars['Int']['input']>;
  skill?: InputMaybe<Scalars['Int']['input']>;
  skillCategory?: InputMaybe<SkillCategory>;
  teamPlayer?: InputMaybe<Scalars['Int']['input']>;
};

export enum ReviewStatus {
  Conflict = 'CONFLICT',
  Done = 'DONE',
  InProgress = 'IN_PROGRESS',
  Todo = 'TODO'
}

export type ReviewedApplicantRecordDto = {
  __typename?: 'ReviewedApplicantRecordDTO';
  applicantRecordId: Scalars['ID']['output'];
  review?: Maybe<Review>;
  reviewerHasConflict: Scalars['Boolean']['output'];
  reviewerId: Scalars['ID']['output'];
  score?: Maybe<Scalars['Int']['output']>;
  status: Scalars['String']['output'];
};

export type ReviewedApplicantRecordWithReviewerDto = {
  __typename?: 'ReviewedApplicantRecordWithReviewerDTO';
  reviewedApplicantRecord: ReviewedApplicantRecordDto;
  reviewer: UserDto;
};

export type ReviewedApplicantsDto = {
  __typename?: 'ReviewedApplicantsDTO';
  applicantFirstName: Scalars['String']['output'];
  applicantLastName: Scalars['String']['output'];
  applicantRecordId: Scalars['ID']['output'];
  reviewStatus: ReviewStatus;
};

export enum Role {
  Admin = 'Admin',
  SuperAdmin = 'SuperAdmin',
  User = 'User'
}

export type ShortAnswerQuestion = {
  __typename?: 'ShortAnswerQuestion';
  answer: Scalars['String']['output'];
  question: Scalars['String']['output'];
};

export enum SimpleEntityEnum {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D'
}

export type SimpleEntityRequestDto = {
  boolField: Scalars['Boolean']['input'];
  enumField: Enum;
  intField: Scalars['Int']['input'];
  stringArrayField: Array<InputMaybe<Scalars['String']['input']>>;
  stringField: Scalars['String']['input'];
};

export type SimpleEntityResponseDto = {
  __typename?: 'SimpleEntityResponseDTO';
  boolField: Scalars['Boolean']['output'];
  enumField: SimpleEntityEnum;
  id: Scalars['ID']['output'];
  intField: Scalars['Int']['output'];
  stringArrayField: Array<Maybe<Scalars['String']['output']>>;
  stringField: Scalars['String']['output'];
};

export enum SkillCategory {
  Intermediate = 'INTERMEDIATE',
  Junior = 'JUNIOR',
  Senior = 'SENIOR'
}

export type TeamsDashboardMemberDto = {
  __typename?: 'TeamsDashboardMemberDTO';
  firstName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isArchived: Scalars['Boolean']['output'];
  joined?: Maybe<Scalars['String']['output']>;
  lastName: Scalars['String']['output'];
  role?: Maybe<Scalars['String']['output']>;
  termsOnProject: Scalars['String']['output'];
};

export type TeamsDashboardTeamDto = {
  __typename?: 'TeamsDashboardTeamDTO';
  id: Scalars['ID']['output'];
  isArchived: Scalars['Boolean']['output'];
  members: Array<TeamsDashboardMemberDto>;
  projectName: Scalars['String']['output'];
};

export type TermCycleDto = {
  __typename?: 'TermCycleDTO';
  applicationCount: Scalars['Int']['output'];
  department?: Maybe<Scalars['String']['output']>;
  interviewEnd?: Maybe<Scalars['String']['output']>;
  interviewStart?: Maybe<Scalars['String']['output']>;
  interviewerCount: Scalars['Int']['output'];
  nextAction?: Maybe<Scalars['String']['output']>;
  position: Scalars['String']['output'];
  reviewerCount: Scalars['Int']['output'];
  selectedCount: Scalars['Int']['output'];
  stage: Scalars['String']['output'];
  step: Scalars['Int']['output'];
  stepTitle: Scalars['String']['output'];
  term: Scalars['String']['output'];
};

export type UnmatchedApplicantDto = {
  __typename?: 'UnmatchedApplicantDTO';
  applicantRecordId: Scalars['ID']['output'];
  firstName: Scalars['String']['output'];
  interviewedApplicantRecordId: Scalars['ID']['output'];
  lastName: Scalars['String']['output'];
};

export type UpdateAdminCommentDto = {
  comment: Scalars['String']['input'];
};

export type UpdateInterviewDelegationDto = {
  interviewHasConflict?: InputMaybe<InterviewConflict>;
};

export type UpdateInterviewGroupDto = {
  schedulingLink?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<InterviewGroupStatus>;
};

export type UpdateInterviewedApplicantRecordDto = {
  interviewDate?: InputMaybe<Scalars['String']['input']>;
  interviewJson?: InputMaybe<InterviewInput>;
  interviewNotesId?: InputMaybe<Scalars['String']['input']>;
  score?: InputMaybe<Scalars['Int']['input']>;
  status?: InputMaybe<InterviewStatus>;
};

export type UpdateReviewedApplicantRecordDto = {
  review?: InputMaybe<ReviewInput>;
  reviewerHasConflict?: InputMaybe<Scalars['Boolean']['input']>;
  status?: InputMaybe<ReviewStatus>;
};

export type UpdateUserDto = {
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  isArchived: Scalars['Boolean']['input'];
  lastName: Scalars['String']['input'];
  position?: InputMaybe<Scalars['String']['input']>;
  role: Role;
};

export type UserDto = {
  __typename?: 'UserDTO';
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isArchived: Scalars['Boolean']['output'];
  lastName: Scalars['String']['output'];
  position?: Maybe<Scalars['String']['output']>;
  role: Role;
};
