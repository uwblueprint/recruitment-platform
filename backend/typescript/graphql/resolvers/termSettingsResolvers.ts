import TermSettingsService from "../../services/implementations/termSettingsService";
import ITermSettingsService from "../../services/interfaces/ITermSettingsService";
import { AdvanceTermCycleInput, TermCycleDTO } from "../../types";

const termSettingsService: ITermSettingsService = new TermSettingsService();

const termSettingsResolvers = {
  Query: {
    termSettingsTerms: (): Promise<string[]> => termSettingsService.getTerms(),
    termCycles: (
      _parent: undefined,
      { term }: { term: string },
    ): Promise<TermCycleDTO[]> => termSettingsService.getTermCycles(term),
  },
  Mutation: {
    advanceTermCycle: (
      _parent: undefined,
      { input }: { input: AdvanceTermCycleInput },
    ): Promise<TermCycleDTO> => termSettingsService.advanceTermCycle(input),
    cleanupTerm: (
      _parent: undefined,
      { term, confirmation }: { term: string; confirmation: string },
    ): Promise<number> => termSettingsService.cleanupTerm(term, confirmation),
  },
};

export default termSettingsResolvers;
