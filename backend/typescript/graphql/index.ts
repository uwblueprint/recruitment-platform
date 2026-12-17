import { makeExecutableSchema, gql } from "apollo-server-express";
import { applyMiddleware } from "graphql-middleware";
import { GraphQLUpload } from "graphql-upload";
import { merge } from "lodash";

import {
  isAuthorizedByEmail,
  isAuthorizedByRole,
  isAuthorizedByUserId,
  isAuthorizedForApplicantReview,
  isAuthorizedForInterviewGroup,
  isAuthorizedForInterview,
  isAuthorizedForInterviewByApplicantRecord,
} from "../middlewares/auth";
import adminCommentResolvers from "./resolvers/adminCommentResolvers";
import applicantRecordResolvers from "./resolvers/applicantRecordResolvers";
import authResolvers from "./resolvers/authResolvers";
import entityResolvers from "./resolvers/entityResolvers";
import simpleEntityResolvers from "./resolvers/simpleEntityResolvers";
import reviewedApplicantRecordResolvers from "./resolvers/reviewedApplicantRecordResolvers";
import reviewDashboardResolvers from "./resolvers/reviewDashboardResolvers";
import reviewPageResolvers from "./resolvers/reviewPageResolvers";
import userResolvers from "./resolvers/userResolvers";
import positionResolvers from "./resolvers/positionResolvers";
import projectResolvers from "./resolvers/projectResolvers";
import departmentResolvers from "./resolvers/departmentResolvers";
import projectType from "./types/projectType";
import positionType from "./types/positionType";
import departmentType from "./types/departmentType";
import adminCommentType from "./types/adminCommentType";
import applicantRecordType from "./types/applicantRecordType";
import authType from "./types/authType";
import entityType from "./types/entityType";
import interviewDashboardTypes from "./types/interviewDashboardType";
import interviewInvitesTypes from "./types/interviewInvitesTypes";
import interviewDelegationsTypes from "./types/interviewDelegationType";
import interviewedApplicantRecordsTypes from "./types/interviewedApplicantRecordsType";
import interviewGroupTypes from "./types/interviewGroupType";
import interviewPageType from "./types/interviewPageType";
import reviewDashboardType from "./types/reviewDashboardType";
import reviewedApplicantRecordTypes from "./types/reviewedApplicantRecordType";
import reviewPageType from "./types/reviewPageType";
import simpleEntityType from "./types/simpleEntityType";
import userType from "./types/userType";
import interviewedApplicantRecordResolvers from "./resolvers/interviewedApplicantRecordResolvers";
import interviewDelegationResolvers from "./resolvers/interviewDelegationResolvers";
import interviewGroupResolvers from "./resolvers/interviewGroupResolvers";
import interviewPageResolvers from "./resolvers/interviewPageResolvers";
import interviewDashboardResolvers from "./resolvers/interviewDashboardResolvers";
import interviewInvitesDashboardResolvers from "./resolvers/interviewInvitesDashboardResolvers";
import membersDashboardType from "./types/membersDashboardType";
import teamsDashboardType from "./types/teamsDashboardType";
import managementCompositeResolvers from "./resolvers/managementCompositeResolvers";
import {
  scopeFiltersToManagedPositions,
  scopeArgsToManagedPositions,
  isAuthorizedForApplicantRecordPosition,
  viaAdminComment,
  viaInterviewedApplicantRecord,
} from "../middlewares/positionScope";

const query = gql`
  type Query {
    _empty: String
  }
`;

const mutation = gql`
  type Mutation {
    _empty: String
  }
`;

const executableSchema = makeExecutableSchema({
  typeDefs: [
    query,
    mutation,
    adminCommentType,
    applicantRecordType,
    authType,
    entityType,
    interviewDashboardTypes,
    interviewInvitesTypes,
    interviewDelegationsTypes,
    interviewGroupTypes,
    interviewPageType,
    interviewedApplicantRecordsTypes,
    reviewDashboardType,
    reviewedApplicantRecordTypes,
    reviewPageType,
    simpleEntityType,
    userType,
    positionType,
    projectType,
    membersDashboardType,
    teamsDashboardType,
    departmentType,
  ],
  resolvers: merge(
    { Upload: GraphQLUpload },
    adminCommentResolvers,
    applicantRecordResolvers,
    authResolvers,
    entityResolvers,
    interviewedApplicantRecordResolvers,
    simpleEntityResolvers,
    reviewedApplicantRecordResolvers,
    reviewDashboardResolvers,
    reviewPageResolvers,
    userResolvers,
    positionResolvers,
    projectResolvers,
    departmentResolvers,
    interviewDelegationResolvers,
    interviewGroupResolvers,
    interviewPageResolvers,
    interviewDashboardResolvers,
    interviewInvitesDashboardResolvers,
    managementCompositeResolvers,
  ),
});

const authorizedByAllRoles = () =>
  isAuthorizedByRole(new Set(["User", "Admin", "SuperAdmin"]));
const authorizedByAdmin = () =>
  isAuthorizedByRole(new Set(["Admin", "SuperAdmin"]));
const authorizedBySuperAdmin = () =>
  isAuthorizedByRole(new Set(["SuperAdmin"]));

const graphQLMiddlewares = {
  Query: {
    entity: authorizedByAllRoles(),
    entities: authorizedByAllRoles(),
    simpleEntity: authorizedByAllRoles(),
    simpleEntities: authorizedByAllRoles(),
    userById: authorizedByAdmin(),
    userByEmail: authorizedByAdmin(),
    usersByPosition: authorizedByAdmin(),
    users: authorizedByAdmin(),
    positions: authorizedByAdmin(),
    projects: authorizedByAdmin(),
    departments: authorizedByAdmin(),
    adminCommentsByApplicantRecordId: authorizedByAdmin(),
    adminCommentById: authorizedByAdmin(),
    reviewedApplicantRecord: isAuthorizedForApplicantReview({
      requireOwnReview: true,
    }),
    reviewedApplicantRecordsByApplicantRecordId: isAuthorizedForApplicantReview(
      {
        allowAdminRead: true,
      },
    ),
    reviewedApplicantsByUserId: isAuthorizedByUserId("userId"),
    application: isAuthorizedForApplicantReview({ allowAdminRead: true }),
    interviewedApplicantRecord: isAuthorizedForInterview(),
    interviewDelegation: isAuthorizedForInterview({
      requireOwnInterviewer: true,
    }),
    interviewGroup: isAuthorizedForInterviewGroup(),
    interviewedApplicantsByUserId: isAuthorizedByUserId("userId"),
    interviewedPairingsByUserId: isAuthorizedByUserId("userId"),
    interviewersByGroupId: isAuthorizedForInterviewGroup(),
    interviewNotes: isAuthorizedForInterview(),
    interviewedApplicantRecordByApplicantRecordId: isAuthorizedForInterviewByApplicantRecord(),
    interviewReviewDetails: isAuthorizedForInterviewByApplicantRecord(),
    interviewApplication: isAuthorizedForInterviewByApplicantRecord(),
    reviewDashboard: authorizedByAdmin(),
    reviewDashboardCounts: authorizedByAdmin(),
    reviewDashboardApplicantRecordIds: authorizedByAdmin(),
    reviewDashboardSidePanel: authorizedByAdmin(),
    dashboardFilterOptions: authorizedByAdmin(),
    reviewDashboardCSV: authorizedByAdmin(),
    interviewDashboard: authorizedByAdmin(),
    interviewDashboardCounts: authorizedByAdmin(),
    interviewDashboardSidePanel: authorizedByAdmin(),
    interviewInvites: authorizedByAdmin(),
    interviewInvitesCounts: authorizedByAdmin(),
    interviewUnmatchedApplicants: authorizedByAdmin(),
    membersDashboard: authorizedByAdmin(),
    membersDashboardCount: authorizedByAdmin(),
    teamsDashboard: authorizedByAdmin(),
    membersDashboardSidePanel: authorizedByAdmin(),
  },
  Mutation: {
    createEntity: authorizedByAllRoles(),
    updateEntity: authorizedByAllRoles(),
    deleteEntity: authorizedByAllRoles(),
    createSimpleEntity: authorizedByAllRoles(),
    updateSimpleEntity: authorizedByAllRoles(),
    deleteSimpleEntity: authorizedByAllRoles(),
    createUser: authorizedByAdmin(),
    updateUser: authorizedByAdmin(),
    deleteUserById: authorizedBySuperAdmin(),
    deleteUserByEmail: authorizedBySuperAdmin(),
    logout: isAuthorizedByUserId("userId"),
    resetPassword: isAuthorizedByEmail("email"),
    createAdminComment: authorizedByAdmin(),
    updateAdminComment: authorizedByAdmin(),
    deleteAdminCommentById: authorizedByAdmin(),
    updateApplicantRecordStatus: authorizedByAllRoles(),
    reassignReviewer: authorizedByAdmin(),
    reassignInterviewer: authorizedByAdmin(),
    bulkUpdateApplicantRecordsStatus: authorizedByAdmin(),
    populateApplicantRecords: authorizedByAdmin(),
    sendRejectionEmails: authorizedByAdmin(),
    sendOfferEmails: authorizedByAdmin(),
    updateApplicantRecordIsApplicantFlagged: authorizedByAdmin(),
    updateApplicantRecordShortlistedForInterview: authorizedByAdmin(),
    createReviewedApplicantRecord: authorizedByAdmin(),
    updateReviewedApplicantRecord: isAuthorizedForApplicantReview({
      requireOwnReview: true,
    }),
    deleteReviewedApplicantRecord: authorizedByAdmin(),
    bulkCreateReviewedApplicantRecord: authorizedByAdmin(),
    reportReviewConflict: isAuthorizedForApplicantReview({
      requireOwnReview: true,
    }),
    reportInterviewConflict: isAuthorizedForInterview({
      requireOwnInterviewer: true,
    }),
    createInterviewedApplicantRecord: authorizedByAdmin(),
    updateInterviewedApplicantRecord: isAuthorizedForInterview(),
    deleteInterviewedApplicantRecordById: authorizedByAdmin(),
    createInterviewDelegation: authorizedByAdmin(),
    updateInterviewDelegation: authorizedByAdmin(),
    deleteInterviewDelegation: authorizedByAdmin(),
    bulkCreateInterviewDelegations: authorizedByAdmin(),
    createInterviewGroup: authorizedByAdmin(),
    updateInterviewGroup: authorizedByAdmin(),
    updateInterviewGroupSchedulingLink: isAuthorizedForInterviewGroup(),
    deleteInterviewGroupById: authorizedByAdmin(),
    bulkCreateInterviewGroups: authorizedByAdmin(),
    bulkDeleteInterviewGroupsByIds: authorizedByAdmin(),
    delegateReviewers: authorizedBySuperAdmin(),
    delegateInterviewers: authorizedBySuperAdmin(),
    submitInterviewScores: isAuthorizedForInterview(),
    uploadInterviewNotes: isAuthorizedForInterview(),
    createProject: authorizedBySuperAdmin(),
    archiveProject: authorizedBySuperAdmin(),
  },
};

// Limits regular admins to the applicant positions they manage
const positionScopeMiddlewares = {
  Query: {
    reviewDashboard: scopeFiltersToManagedPositions(),
    reviewDashboardCounts: scopeFiltersToManagedPositions(),
    reviewDashboardApplicantRecordIds: scopeFiltersToManagedPositions(),
    interviewDashboard: scopeFiltersToManagedPositions(),
    interviewDashboardCounts: scopeFiltersToManagedPositions(),
    interviewInvites: scopeFiltersToManagedPositions(),
    interviewInvitesCounts: scopeFiltersToManagedPositions(),
    dashboardFilterOptions: scopeArgsToManagedPositions(),
    interviewUnmatchedApplicants: scopeArgsToManagedPositions(),
    reviewDashboardSidePanel: isAuthorizedForApplicantRecordPosition(
      (args) => args.applicantRecordId,
    ),
    interviewDashboardSidePanel: isAuthorizedForApplicantRecordPosition(
      (args) => args.applicantRecordId,
    ),
    adminCommentsByApplicantRecordId: isAuthorizedForApplicantRecordPosition(
      (args) => args.applicantRecordId,
    ),
    adminCommentById: isAuthorizedForApplicantRecordPosition(
      viaAdminComment((args) => args.id),
    ),
    reviewedApplicantRecordsByApplicantRecordId: isAuthorizedForApplicantRecordPosition(
      (args) => args.applicantRecordId,
    ),
    application: isAuthorizedForApplicantRecordPosition(
      (args) => args.applicantRecordId,
    ),
  },
  Mutation: {
    createAdminComment: isAuthorizedForApplicantRecordPosition(
      (args) => args.adminComment.applicantRecordId,
    ),
    updateAdminComment: isAuthorizedForApplicantRecordPosition(
      viaAdminComment((args) => args.id),
    ),
    deleteAdminCommentById: isAuthorizedForApplicantRecordPosition(
      viaAdminComment((args) => args.id),
    ),
    updateApplicantRecordStatus: isAuthorizedForApplicantRecordPosition(
      (args) => args.id,
    ),
    updateApplicantRecordIsApplicantFlagged: isAuthorizedForApplicantRecordPosition(
      (args) => args.id,
    ),
    updateApplicantRecordShortlistedForInterview: isAuthorizedForApplicantRecordPosition(
      (args) => args.id,
    ),
    bulkUpdateApplicantRecordsStatus: isAuthorizedForApplicantRecordPosition(
      (args) => args.ids,
    ),
    sendRejectionEmails: isAuthorizedForApplicantRecordPosition(
      (args) => args.ids,
    ),
    sendOfferEmails: isAuthorizedForApplicantRecordPosition((args) => args.ids),
    reassignReviewer: isAuthorizedForApplicantRecordPosition(
      (args) => args.applicantRecordId,
    ),
    reassignInterviewer: isAuthorizedForApplicantRecordPosition(
      (args) => args.applicantRecordId,
    ),
    createReviewedApplicantRecord: isAuthorizedForApplicantRecordPosition(
      (args) => args.reviewedApplicantRecord.applicantRecordId,
    ),
    bulkCreateReviewedApplicantRecord: isAuthorizedForApplicantRecordPosition(
      (args) =>
        args.reviewedApplicantRecords.map(
          ({ applicantRecordId }: { applicantRecordId: string }) =>
            applicantRecordId,
        ),
    ),
    deleteReviewedApplicantRecord: isAuthorizedForApplicantRecordPosition(
      (args) => args.applicantRecordId,
    ),
    createInterviewedApplicantRecord: isAuthorizedForApplicantRecordPosition(
      (args) => args.interviewedApplicantRecord.applicantRecordId,
    ),
    deleteInterviewedApplicantRecordById: isAuthorizedForApplicantRecordPosition(
      viaInterviewedApplicantRecord(
        (args) => args.interviewedApplicantRecordId,
      ),
    ),
    createInterviewDelegation: isAuthorizedForApplicantRecordPosition(
      viaInterviewedApplicantRecord(
        (args) => args.interviewDelegation.interviewedApplicantRecordId,
      ),
    ),
    updateInterviewDelegation: isAuthorizedForApplicantRecordPosition(
      viaInterviewedApplicantRecord(
        (args) => args.interviewedApplicantRecordId,
      ),
    ),
    deleteInterviewDelegation: isAuthorizedForApplicantRecordPosition(
      viaInterviewedApplicantRecord(
        (args) => args.interviewedApplicantRecordId,
      ),
    ),
    bulkCreateInterviewDelegations: isAuthorizedForApplicantRecordPosition(
      viaInterviewedApplicantRecord((args) =>
        args.delegations.map(
          ({
            interviewedApplicantRecordId,
          }: {
            interviewedApplicantRecordId: string;
          }) => interviewedApplicantRecordId,
        ),
      ),
    ),
  },
};

export default applyMiddleware(
  executableSchema,
  graphQLMiddlewares,
  positionScopeMiddlewares,
);
