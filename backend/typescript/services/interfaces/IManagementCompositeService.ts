import {
  MembersDashboardFilterOptionsDTO,
  MembersDashboardFilters,
  MembersDashboardRowDTO,
  MembersDashboardSidePanelDTO,
} from "../../types/membersDashboard";
import { TeamsDashboardTeamDTO } from "../../types/teamsDashboard";

interface IManagementCompositeService {
  /**
   * Pagination-supporting viewing of the members management dashboard
   * @Param pageNumber the page the viewer is on
   * @Param resultsPerPage the number of results per page
   * @Param filters optional search, role, team, and status filters
   */
  getMembersDashboard(
    pageNumber: number,
    resultsPerPage: number,
    filters?: MembersDashboardFilters,
  ): Promise<MembersDashboardRowDTO[]>;

  /**
   * Gets the total number of members shown on the members dashboard
   * @Param filters the same filters passed to getMembersDashboard
   */
  getMembersDashboardCount(filters?: MembersDashboardFilters): Promise<number>;

  /**
   * Teams shown on the Active Teams and Archived Teams tabs.
   * @param isArchived false for active teams, true for archived teams, null for both
   */
  getTeamsDashboard(
    isArchived: boolean | null,
  ): Promise<TeamsDashboardTeamDTO[]>;

  /**
   * Gets the members management side panel showing member information
   */
  getMembersDashboardSidePanel(
    userId: number,
  ): Promise<MembersDashboardSidePanelDTO>;

  /**
   * Fetches the filter options for the members (user management) dashboard:
   * non-archived positions, active (non-archived) teams, and member statuses.
   * @returns MembersDashboardFilterOptionsDTO with all filter options
   */
  getMembersDashboardFilterOptions(): Promise<MembersDashboardFilterOptionsDTO>;
}

export default IManagementCompositeService;
