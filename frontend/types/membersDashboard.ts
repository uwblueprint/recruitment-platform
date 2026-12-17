import type { FilterOption } from "@/components/dashboard/filters";
import type { MembersDashboardFilters } from "@/graphql/typeUtils";
import { MembersDashboardRowDTO } from "../../backend/typescript/types/membersDashboard";

/** Display-ready row; map the generated query result to this shape in the API hook. */
export type Member = {
  id: string;
  name: string;
  role: string;
  team: string;
  joined: string;
  status: string;
};

export type MemberSidePanelDetails = Member & {
  pastTeams: { team: string; role: string; term: string }[];
};

/**
 * Filters sent to the membersDashboard query. roles are position titles,
 * teams are project ids, and statuses are ACTIVE / INACTIVE, all taken from
 * the membersDashboardFilterOptions query.
 */
export type { MembersDashboardFilters } from "@/graphql/typeUtils";

export type MembersDashboardVariables = {
  pageNumber: number;
  resultsPerPage: number;
  filters?: MembersDashboardFilters;
};

/** Fields supported by member updates and their dropdown options. */
export type MemberEditableField = keyof Pick<
  Member,
  "role" | "team" | "status"
>;
export type MemberUpdates = Partial<Pick<Member, MemberEditableField>>;

export type MembersDashboardFilterOptions = Record<
  "roles" | "teams" | "statuses",
  FilterOption[]
>;
