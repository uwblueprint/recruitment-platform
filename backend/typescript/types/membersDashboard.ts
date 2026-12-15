import { FilterOption } from "./reviewDashboard";

export type MembersDashboardRowDTO = {
  id: number;
  firstName: string;
  lastName: string;
  role: string | null;
  team: string | null;
  joined: string | null;
  isArchived: boolean;
};

export type MemberPastTeamDTO = {
  team: string | null;
  role: string;
  term: string;
};

export type MembersDashboardSidePanelDTO = MembersDashboardRowDTO & {
  pastTeams: MemberPastTeamDTO[];
};

export type MembersDashboardFilters = {
  search?: string;
  /** Position titles, matched against the member's current term record. */
  roles?: string[];
  /** Project ids, matched against the member's current term record. */
  teams?: string[];
  /** UserStatusEnum values; ACTIVE = not archived, INACTIVE = archived. */
  statuses?: string[];
};

export type MembersDashboardFilterOptionsDTO = {
  positions: FilterOption[];
  activeTeams: FilterOption[];
  statuses: FilterOption[];
};
