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
   * Runs the current step's side effects (see termCycleStepHandlers) and moves
   * the position to the next step.
   * @throws Error if the position is unknown or archived, the term has no
   * data, `expectedStep` is stale, the position is already at its last step,
   * required inputs (interview dates) are missing/invalid, or a side effect
   * (delegation or email) fails. The position then stays at its step.
   */
  advanceTermCycle(input: AdvanceTermCycleInput): Promise<TermCycleDTO>;

  /**
   * Permanently deletes all recruitment data for the term (applicants and
   * everything hanging off them, emptied interview groups, cycle state). Member
   * accounts are kept.
   * @param confirmation must equal `term`
   * @returns the number of applicants deleted
   * @throws Error if confirmation does not match
   */
  cleanupTerm(term: string, confirmation: string): Promise<number>;
}

export default ITermSettingsService;
