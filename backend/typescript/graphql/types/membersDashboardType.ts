import { gql } from "apollo-server-express";

const membersDashboardType = gql`
  type MembersDashboardRowDTO {
    id: ID!
    firstName: String!
    lastName: String!
    role: String
    team: String
    joined: String
    isArchived: Boolean!
  }

  input MembersDashboardFilters {
    search: String
    "Position titles"
    roles: [String!]
    "Project ids"
    teams: [String!]
    "ACTIVE and/or INACTIVE"
    statuses: [String!]
  }

  type MembersDashboardFilterOptionsDTO {
    positions: [FilterOption!]!
    activeTeams: [FilterOption!]!
    statuses: [FilterOption!]!
  }

  extend type Query {
    membersDashboard(
      pageNumber: Int!
      resultsPerPage: Int!
      filters: MembersDashboardFilters
    ): [MembersDashboardRowDTO!]!
    membersDashboardCount(filters: MembersDashboardFilters): Int!
    membersDashboardFilterOptions: MembersDashboardFilterOptionsDTO!
  }

  type MemberPastTeamDTO {
    team: String
    role: String!
    term: String!
  }

  type MembersDashboardSidePanelDTO {
    id: ID!
    firstName: String!
    lastName: String!
    role: String
    team: String
    joined: String
    isArchived: Boolean!
    pastTeams: [MemberPastTeamDTO!]!
  }

  extend type Query {
    membersDashboardSidePanel(userId: ID!): MembersDashboardSidePanelDTO!
  }
`;

export default membersDashboardType;
