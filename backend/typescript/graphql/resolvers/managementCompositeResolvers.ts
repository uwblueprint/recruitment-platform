import ManagementCompositeService from "../../services/implementations/managementCompositeService";
import {
  MembersDashboardFilterOptionsDTO,
  MembersDashboardFilters,
  MembersDashboardRowDTO,
  MembersDashboardSidePanelDTO,
  TeamsDashboardTeamDTO,
} from "../../types";

const managementCompositeService = new ManagementCompositeService();

const managementCompositeResolvers = {
  Query: {
    membersDashboard: async (
      _parent: undefined,
      {
        pageNumber,
        resultsPerPage,
        filters,
      }: {
        pageNumber: number;
        resultsPerPage: number;
        filters?: MembersDashboardFilters;
      },
    ): Promise<MembersDashboardRowDTO[]> =>
      managementCompositeService.getMembersDashboard(
        pageNumber,
        resultsPerPage,
        filters,
      ),
    membersDashboardCount: (
      _parent: undefined,
      { filters }: { filters?: MembersDashboardFilters },
    ): Promise<number> =>
      managementCompositeService.getMembersDashboardCount(filters),
    membersDashboardFilterOptions: (): Promise<MembersDashboardFilterOptionsDTO> =>
      managementCompositeService.getMembersDashboardFilterOptions(),
    teamsDashboard: (
      _parent: undefined,
      { isArchived }: { isArchived: boolean | null },
    ): Promise<TeamsDashboardTeamDTO[]> =>
      managementCompositeService.getTeamsDashboard(isArchived ?? null),
    membersDashboardSidePanel: (
      _parent: undefined,
      { userId }: { userId: number },
    ): Promise<MembersDashboardSidePanelDTO> => {
      return managementCompositeService.getMembersDashboardSidePanel(userId);
    },
  },
};

export default managementCompositeResolvers;
