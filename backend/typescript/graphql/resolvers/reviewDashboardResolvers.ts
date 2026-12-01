import ReviewCompositeService from "../../services/implementations/reviewCompositeService";
import {
  DashboardView,
  DashboardFilterOptionsDTO,
  DashboardFilters,
  ReviewDashboardCountsDTO,
  ReviewDashboardRowDTO,
  ReviewDashboardSidePanelDTO,
  ReviewDashboardSortBy,
  ReviewedApplicantRecordDTO,
} from "../../types";

const reviewCompositeService = new ReviewCompositeService();
const reviewDashboardResolvers = {
  Query: {
    reviewDashboardCounts: (
      _parent: undefined,
      { filters }: { filters?: DashboardFilters },
    ): Promise<ReviewDashboardCountsDTO> =>
      reviewCompositeService.getReviewDashboardCounts(filters),
    reviewDashboard: async (
      _parent: undefined,
      {
        pageNumber,
        resultsPerPage,
        sortBy,
        sortAscending,
        filters,
        view,
      }: {
        pageNumber: number;
        resultsPerPage: number;
        sortBy?: ReviewDashboardSortBy;
        sortAscending?: boolean;
        filters?: DashboardFilters;
        view?: DashboardView;
      },
    ): Promise<ReviewDashboardRowDTO[]> => {
      return reviewCompositeService.getReviewDashboard(
        pageNumber,
        resultsPerPage,
        sortBy,
        sortAscending,
        filters,
        view,
      );
    },
    reviewDashboardApplicantRecordIds: async (
      _parent: undefined,
      {
        sortBy,
        sortAscending,
        filters,
      }: {
        sortBy?: ReviewDashboardSortBy;
        sortAscending?: boolean;
        filters?: DashboardFilters;
      },
    ): Promise<string[]> => {
      return reviewCompositeService.getReviewDashboardApplicantRecordIds(
        sortBy,
        sortAscending,
        filters,
      );
    },
    reviewDashboardCSV: (): Promise<string> =>
      reviewCompositeService.getReviewDashboardCSV(),
    reviewDashboardSidePanel: async (
      _parent: undefined,
      { applicantRecordId }: { applicantRecordId: string },
    ): Promise<ReviewDashboardSidePanelDTO> => {
      return reviewCompositeService.getReviewDashboardSidePanel(
        applicantRecordId,
      );
    },
    dashboardFilterOptions: async (
      _parent: undefined,
      // allowedPositions is set by the position scope middleware; not a GraphQL argument.
      {
        department,
        allowedPositions,
      }: { department?: string; allowedPositions?: string[] },
    ): Promise<DashboardFilterOptionsDTO> => {
      return reviewCompositeService.getDashboardFilterOptions(
        department,
        allowedPositions,
      );
    },
  },
  Mutation: {
    delegateReviewers: async (
      _parent: undefined,
      { positions }: { positions: string[] },
    ): Promise<ReviewedApplicantRecordDTO[]> => {
      return reviewCompositeService.delegateReviewers(positions);
    },
  },
};

export default reviewDashboardResolvers;
