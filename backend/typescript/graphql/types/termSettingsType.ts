import { gql } from "apollo-server-express";

const termSettingsType = gql`
  type TermCycleDTO {
    term: String!
    position: String!
    department: String
    step: Int!
    stage: String!
    stepTitle: String!
    nextAction: String
    interviewStart: String
    interviewEnd: String
    applicationCount: Int!
    reviewerCount: Int!
    selectedCount: Int!
    interviewerCount: Int!
  }

  input AdvanceTermCycleInput {
    term: String!
    position: String!
    expectedStep: Int!
    interviewStart: String
    interviewEnd: String
  }

  extend type Query {
    termSettingsTerms: [String!]!
    termCycles(term: String!): [TermCycleDTO!]!
  }

  extend type Mutation {
    advanceTermCycle(input: AdvanceTermCycleInput!): TermCycleDTO!
    cleanupTerm(term: String!, confirmation: String!): Int!
  }
`;

export default termSettingsType;
