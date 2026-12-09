export const TERM_CYCLE_STAGES = [
  "Applications",
  "Reviews",
  "Interviews",
  "Offers",
  "Cleanup",
] as const;

export type TermCycleStage = typeof TERM_CYCLE_STAGES[number];

/**
 * Every sub-step a position passes through, in order. A position's `step` is an
 * index into this list and is the step it is currently *in*. Advancing runs the
 * action that finishes that step (see TermSettingsService.advanceTermCycle).
 */
export const TERM_CYCLE_STEPS = [
  {
    title: "Applications closed",
    stage: "Applications",
    action: "Import applications",
  },
  {
    title: "Applications imported",
    stage: "Applications",
    action: "Start reviews",
  },
  { title: "Reviews open", stage: "Reviews", action: "Close reviews" },
  {
    title: "Interview selection open",
    stage: "Reviews",
    action: "Close interview selection",
  },
  {
    title: "Interview selection closed",
    stage: "Reviews",
    action: "Start interviews",
  },
  {
    title: "Calendly links open",
    stage: "Interviews",
    action: "Close Calendly submissions",
  },
  { title: "Interviews open", stage: "Interviews", action: "Close interviews" },
  {
    title: "Offer selection open",
    stage: "Interviews",
    action: "Close offer selection",
  },
  { title: "Sending offers", stage: "Offers", action: null },
] as const;

export const TERM_CYCLE_LAST_STEP = TERM_CYCLE_STEPS.length - 1;

export type TermCycleAction = NonNullable<
  typeof TERM_CYCLE_STEPS[number]["action"]
>;

const TERM_SEASON_ORDER = ["winter", "spring", "summer", "fall"];

/**
 * Orders terms like "Fall 2026" newest first: by year, then by season within
 * the year. Terms that don't match that shape sort last, alphabetically.
 */
export const compareTermsNewestFirst = (a: string, b: string): number => {
  const parse = (term: string) => {
    const match = /^\s*([A-Za-z]+)\s+(\d{4})\s*$/.exec(term);
    const season = match
      ? TERM_SEASON_ORDER.indexOf(match[1].toLowerCase())
      : -1;
    return match && season !== -1 ? { year: Number(match[2]), season } : null;
  };
  const ta = parse(a);
  const tb = parse(b);
  if (ta && tb) return tb.year - ta.year || tb.season - ta.season;
  if (ta) return -1;
  if (tb) return 1;
  return a.localeCompare(b);
};

export type TermCycleDTO = {
  term: string;
  position: string;
  /** The position's department; null for positions without one. */
  department?: string | null;
  step: number;
  stage: TermCycleStage;
  stepTitle: string;
  nextAction?: string | null;
  interviewStart?: string | null;
  interviewEnd?: string | null;
  applicationCount: number;
  reviewerCount: number;
  selectedCount: number;
  interviewerCount: number;
};

export type AdvanceTermCycleInput = {
  term: string;
  position: string;
  /** The step the client believes the position is in; stale requests are rejected. */
  expectedStep: number;
  /** Required when starting interviews. ISO dates (YYYY-MM-DD). */
  interviewStart?: string;
  interviewEnd?: string;
};
