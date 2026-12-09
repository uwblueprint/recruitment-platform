import nodemailerConfig from "../../nodemailer.config";
import EmailService from "../../services/implementations/emailService";
import TermSettingsService from "../../services/implementations/termSettingsService";
import IEmailService from "../../services/interfaces/emailService";
import ITermSettingsService from "../../services/interfaces/ITermSettingsService";
import { AdvanceTermCycleInput, TermCycleDTO } from "../../types";

const emailService: IEmailService = new EmailService(
  nodemailerConfig,
  "UW Blueprint Recruitment",
);
const termSettingsService: ITermSettingsService = new TermSettingsService(
  emailService,
);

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
