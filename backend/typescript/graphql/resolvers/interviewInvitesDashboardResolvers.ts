import InterviewCompositeService from "../../services/implementations/interviewCompositeService";
import IInterviewCompositeService from "../../services/interfaces/IInterviewCompositeService";
import {
  InterviewInviteDTO,
  InterviewGroupStatus,
  InterviewInvitesFilters,
  InterviewInvitesCountsDTO,
  InterviewUnmatchedApplicantsByPositionDTO,
} from "../../types";

const interviewCompositeService: IInterviewCompositeService = new InterviewCompositeService();

const interviewInvitesDashboardResolvers = {
  Query: {
    interviewUnmatchedApplicants: (
      _parent: undefined,
      // Set by the position scope middleware; not a GraphQL argument.
      { allowedPositions }: { allowedPositions?: string[] },
    ): Promise<InterviewUnmatchedApplicantsByPositionDTO[]> =>
      interviewCompositeService.getUnmatchedApplicants(allowedPositions),
    interviewInvites: async (
      _parent: undefined,
      {
        pageNumber,
        resultsPerPage,
        status,
        filters,
      }: {
        pageNumber: number;
        resultsPerPage: number;
        status?: InterviewGroupStatus[];
        filters?: InterviewInvitesFilters;
      },
    ): Promise<InterviewInviteDTO[]> => {
      return interviewCompositeService.getInterviewInvites(
        pageNumber,
        resultsPerPage,
        status,
        filters,
      );
    },
    interviewInvitesCounts: async (
      _parent: undefined,
      { filters }: { filters?: InterviewInvitesFilters },
    ): Promise<InterviewInvitesCountsDTO> =>
      interviewCompositeService.getInterviewInvitesCounts(filters),
  },
};

export default interviewInvitesDashboardResolvers;
