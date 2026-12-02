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
