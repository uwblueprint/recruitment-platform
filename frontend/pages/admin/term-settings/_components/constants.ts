import type { DashboardStatusChipOption } from "@/components/dashboard/common";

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

/** Stage chip options for DashboardStatusChip, coloured per stage. */
export const STAGE_OPTIONS: readonly DashboardStatusChipOption<
  (typeof STAGES)[number]
>[] = [
  {
    value: "Applications",
    label: "Applications",
    className: "bg-neutral-100 text-neutral-700",
  },
  { value: "Reviews", label: "Reviews", className: "bg-blue-100 text-blue-900" },
  {
    value: "Interviews",
    label: "Interviews",
    className: "bg-blue-100 text-blue-900",
  },
  { value: "Offers", label: "Offers", className: "bg-green-100 text-green-900" },
  {
    value: "Cleanup",
    label: "Cleanup",
    className: "bg-yellow-50 text-yellow-900",
  },
];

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
    "Send rejections from the Review Dashboard",
    `${c.interviewerCount} interviewers submitting their Calendly links`,
    "Interviews and assessments in progress",
    "Admins choosing who gets offers on the Interview Dashboard",
    "Send offers from the Interview Dashboard",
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
    description: "Opens reviews for this role.",
    effects: [
      "Reviewers are assigned automatically",
      "Each reviewer is emailed their assignments and a link",
    ],
  },
  2: {
    description: "Marks reviews as closed for this role.",
    effects: [
      "Not locked yet: reviewers can still submit and edit reviews",
      "Admins in this role's department are emailed that interview selection is open",
    ],
  },
  3: {
    description: "Marks interview selection as closed for this role.",
    effects: [
      "Not locked yet: statuses and shortlist flags can still change",
      "Next: send rejections from the Review Dashboard",
    ],
  },
  4: {
    description: "Opens interviews for this role between the dates you pick.",
    effects: [
      'Applicants marked "Selected" get interviewer groups',
      "Each interviewer is emailed their group, candidates and the date range",
    ],
  },
  5: {
    description: "Marks Calendly submissions as closed for this role.",
    effects: [
      "Not locked yet: scheduling links can still change",
      "Next: send invites from the Interview Invites page",
    ],
  },
  6: {
    description: "Marks interviews as closed for this role.",
    effects: [
      "Not locked yet: interviewers can still edit assessments",
      "Admins in this role's department are emailed that offer selection is open",
    ],
  },
  7: {
    description: "Marks offer selection as closed for this role.",
    effects: [
      "Not locked yet: offer decisions can still change",
      "Next: send offers from the Interview Dashboard",
    ],
  },
};
