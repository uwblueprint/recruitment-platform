import { ValueOf } from "../utilities/typingUtils";
import { ApplicationStatus, SkillCategory } from "./applicantRecord";
import { InterviewConflict } from "./interviewDelegation";
import { Interview, InterviewStatus } from "./interviewedApplicantRecord";
import { UserDTO } from "./user";

export const InterviewDashboardSortByEnum = {
  FIRST_NAME: "FIRST_NAME",
  LAST_NAME: "LAST_NAME",
  POSITION: "POSITION",
  INTERVIEWER_1: "INTERVIEWER_1",
  INTERVIEWER_2: "INTERVIEWER_2",
  INTERVIEW_SCORE: "INTERVIEW_SCORE",
  APPLICATION_STATUS: "APPLICATION_STATUS",
} as const;

export type InterviewDashboardSortBy = ValueOf<
  typeof InterviewDashboardSortByEnum
>;

export type InterviewDashboardInterviewerDTO = {
  userInfo: UserDTO;
  interviewHasConflict: InterviewConflict | null;
};

export type InterviewDashboardRowDTO = {
  applicantRecordId: string;
  firstName: string;
  lastName: string;
  position: string;
  applicationStatus: ApplicationStatus;
  isApplicantFlagged: boolean;
  hasRoleConflict: boolean;
  interviewers: InterviewDashboardInterviewerDTO[];
  interviewScore: number | null;
};

export type InterviewDashboardSidePanelDTO = {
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
  interviewers: UserDTO[];
  interview: Interview | null;
  interviewStatus: InterviewStatus | null;
  interviewScore: number | null;
  interviewedApplicantRecordId: string | null;
  interviewDate: Date | null;
};

export type InterviewDashboardCountsDTO = {
  all: number;
  shortlisted: number;
  conflicts: number;
};
