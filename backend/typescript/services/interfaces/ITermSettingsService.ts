import { AdvanceTermCycleInput, TermCycleDTO } from "../../types";

interface ITermSettingsService {
  /**
   * Terms that have applicants or a recorded cycle, newest first.
   */
  getTerms(): Promise<string[]>;

  /**
   * Cycle state for every non-archived position in the term. Positions with no
   * recorded state are reported at step 0.
   */
  getTermCycles(term: string): Promise<TermCycleDTO[]>;

  /**
   * Finishes the position's current step and moves it to the next one, running
   * that step's side effect (e.g. assigning reviewers).
   * @throws Error if `expectedStep` is stale, the position is already at its
   * last step, or required inputs (interview dates) are missing/invalid.
   */
  advanceTermCycle(input: AdvanceTermCycleInput): Promise<TermCycleDTO>;

  /**
   * Permanently deletes all recruitment data for the term (applicants and
   * everything hanging off them, interview groups, cycle state). Member
   * accounts are kept.
   * @param confirmation must equal `term`
   * @returns the number of applicants deleted
   * @throws Error if confirmation does not match
   */
  cleanupTerm(term: string, confirmation: string): Promise<number>;
}

export default ITermSettingsService;
