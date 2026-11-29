import { ValueOf } from "../utilities/typingUtils";
import { ApplicationStatus, SkillCategory } from "./applicantRecord";
import { Review, ReviewStatus } from "./reviewedApplicantRecord";
import { PositionScope } from "./position";
import { UserDTO } from "./user";

export const DashboardViewEnum = {
  ALL: "ALL",
  SHORTLISTED: "SHORTLISTED",
  CONFLICTS: "CONFLICTS",
} as const;

export type DashboardView = ValueOf<typeof DashboardViewEnum>;

export const ReviewDashboardSortByEnum = {
  FIRST_NAME: "FIRST_NAME",
  LAST_NAME: "LAST_NAME",
  CHOICE: "CHOICE",
  TIMES_APPLIED: "TIMES_APPLIED",
  REVIEWER_1: "REVIEWER_1",
  REVIEWER_2: "REVIEWER_2",
  TOTAL_SCORE: "TOTAL_SCORE",
  APPLICATION_STATUS: "APPLICATION_STATUS",
} as const;

export type ReviewDashboardSortBy = ValueOf<typeof ReviewDashboardSortByEnum>;

export type ReviewDetails = {
  reviewer: UserDTO;
  review: Review;
  reviewStatus: ReviewStatus;
};

export type ReviewDashboardReviewerDTO = {
  userInfo: UserDTO;
  reviewerHasConflict: boolean;
};

export type ReviewDashboardRowDTO = {
  applicantRecordId: string;
  firstName: string;
  lastName: string;
  position: string;
  timesApplied: string;
  applicationStatus: ApplicationStatus;
  choice: number;
  reviewers: ReviewDashboardReviewerDTO[];
  totalScore: number | null;
  isApplicantFlagged: boolean;
  hasRoleConflict: boolean;
};

export type ReviewDashboardSidePanelDTO = {
  firstName: string;
  lastName: string;
  position: string;
  program: string;
  academicYear: string;
  resumeUrl: string;
  applicationStatus: ApplicationStatus;
  skillCategory: SkillCategory | null;
  reviewDetails: ReviewDetails[];
  shortlistedForInterview: boolean;
  isApplicantFlagged: boolean;
  hasRoleConflict: boolean;
};

export type FilterOption = {
  value: string;
  label: string;
};

export type DashboardFilterOptionsDTO = {
  positions: FilterOption[];
  applicationStatuses: FilterOption[];
  skillCategories: FilterOption[];
  scoreRanges: FilterOption[];
  years: FilterOption[];
  bookmarked: FilterOption[];
};

export type DashboardFilters = PositionScope & {
  /** Free text matched case-insensitively against the applicant's full name. */
  search?: string;
  department?: string;
  positions?: string[];
  applicationStatuses?: ApplicationStatus[];
  skillCategories?: SkillCategory[];
  scoreRanges?: string[];
  years?: string[];
  bookmarked?: boolean;
};

export type ReviewDashboardCountsDTO = {
  all: number;
  shortlisted: number;
  conflicts: number;
};
