/** Mirrors TERM_CYCLE_STEPS / TERM_CYCLE_STAGES in backend/typescript/types/termSettings.ts. */
export const STAGES = [
  "Applications",
  "Reviews",
  "Interviews",
  "Offers",
  "Cleanup",
] as const;

export const STEPS = [
  { title: "Applications closed", stage: 0 },
  { title: "Applications imported", stage: 0 },
  { title: "Reviews open", stage: 1 },
  { title: "Interview selection open", stage: 1 },
  { title: "Interview selection closed", stage: 1 },
  { title: "Calendly links open", stage: 2 },
  { title: "Interviews open", stage: 2 },
  { title: "Offer selection open", stage: 2 },
  { title: "Sending offers", stage: 3 },
] as const;

export const LAST_STEP = STEPS.length - 1;
export const START_INTERVIEWS_STEP = 4;

/** Pill colours per stage, matching the design mockup. */
export const STAGE_PILL: Record<(typeof STAGES)[number], string> = {
  Applications: "bg-neutral-100 text-neutral-700",
  Reviews: "bg-blue-100 text-[#0457B0]",
  Interviews: "bg-blue-100 text-[#0457B0]",
  Offers: "bg-[#E3F5E8] text-[#1B6B34]",
  Cleanup: "bg-[#FFF1D6] text-[#8A5200]",
};

/** What the next stage's first action is, shown under stages not reached yet. */
export const UPCOMING = [
  "Import applications",
  "Start reviews",
  "Start interviews",
  "Send offers",
  "Delete term data",
] as const;

type Counts = {
  applicationCount: number;
  reviewerCount: number;
  interviewerCount: number;
};

/** One-line description of where a role is, shown next to the step title. */
export const stepSubtitle = (step: number, c: Counts): string =>
  [
    "Not imported yet",
    `${c.applicationCount} applications ready for review`,
    `${c.reviewerCount} reviewers assigned · reviews in progress`,
    "Admins choosing who to interview on the Review Dashboard",
    "Picks locked · send rejections from the Review Dashboard",
    `${c.interviewerCount} interviewers submitting their Calendly links`,
    "Interviews and assessments in progress",
    "Admins choosing who gets offers on the Interview Dashboard",
    "Picks locked · send offers from the Interview Dashboard",
  ][step];

/** What the action for each step does, shown in the confirmation dialog. */
export const STEP_EFFECTS: Record<
  number,
  { description: string; effects: string[] }
> = {
  0: {
    description: "Marks applications as closed and imported for this role.",
    effects: [
      "Applicant import is not automated here yet",
      "Nobody is emailed",
    ],
  },
  1: {
    description:
      "Reviewers are assigned to every imported application for this role.",
    effects: ["Reviewers are assigned to applications"],
  },
  2: {
    description:
      "Reviewers can no longer submit or edit reviews for this role.",
    effects: [
      "Reviewers keep read-only access",
      "Unfinished reviews stay incomplete",
    ],
  },
  3: {
    description: "Locks who was picked for interviews.",
    effects: [
      "Admins can no longer change statuses or shortlist flags",
      "Next: send rejections from the Review Dashboard",
    ],
  },
  4: {
    description:
      "Interviewers are put into groups and assigned applicants marked Selected.",
    effects: ["Interview groups and delegations are created"],
  },
  5: {
    description: "Locks the scheduling links interviewers have submitted.",
    effects: [
      "Interviewers can no longer change their Calendly links",
      "Next: send invites from the Interview Invites page",
    ],
  },
  6: {
    description: "Interviewers can no longer edit their assessments.",
    effects: ["Interviewers keep read-only access to their assessments"],
  },
  7: {
    description: "Locks who gets an offer.",
    effects: [
      "Admins can no longer change offer decisions",
      "Next: send offers from the Interview Dashboard",
    ],
  },
};
