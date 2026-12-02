import Link from "next/link";
import Check from "@mui/icons-material/Check";
import ChevronRight from "@mui/icons-material/ChevronRight";
import type { TermCycleResult } from "@/graphql/typeUtils";
import {
  LAST_STEP,
  STAGE_PILL,
  STAGES,
  STEPS,
  UPCOMING,
  stepSubtitle,
} from "./constants";

type Props = {
  cycle: TermCycleResult;
  busy: boolean;
  open: boolean;
  onToggle: () => void;
  onAction: (cycle: TermCycleResult) => void;
};

const MUTED = "text-[#5A5A5A]";
const DONE_BAR = "bg-[#1B7A3A]";
const DONE_TEXT = "text-[#1B6B34]";

const ColumnHeading = ({ children }: { children: string }) => (
  <p
    className={`mb-2 font-source text-[13px] font-semibold uppercase tracking-[0.06em] ${MUTED}`}
  >
    {children}
  </p>
);

export const RoleCard = ({ cycle, busy, open, onToggle, onAction }: Props) => {
  const stageIndex = STEPS[cycle.step].stage;
  const stage = STAGES[stageIndex];
  const panelId = `panel-${cycle.position.replace(/\s+/g, "-")}`;

  return (
    <article
      aria-label={cycle.position}
      className="rounded-lg border border-[#E3E3E3] bg-white"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 py-3 pl-2 pr-5">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="grid min-w-0 flex-[1_1_520px] cursor-pointer grid-cols-[36px_minmax(140px,1.1fr)_minmax(150px,0.9fr)_minmax(0,1.6fr)] items-center gap-x-4 gap-y-2 rounded-md py-1.5 text-left max-[720px]:grid-cols-[36px_minmax(0,1fr)_auto]"
        >
          <span
            aria-hidden
            className={`grid h-9 w-9 place-items-center ${MUTED} transition-transform ${
              open ? "rotate-90" : ""
            }`}
          >
            <ChevronRight fontSize="small" />
          </span>
          <span className="font-poppins text-[17px] font-medium text-neutral-800">
            {cycle.position}
          </span>
          <span className="flex items-center gap-2 whitespace-nowrap">
            <span
              className={`inline-block rounded-full px-3 py-[3px] font-source text-[13px] font-semibold ${STAGE_PILL[stage]}`}
            >
              {stage}
            </span>
            <span className={`font-source text-[13px] tabular-nums ${MUTED}`}>
              {stageIndex + 1} of {STAGES.length}
            </span>
          </span>
          <span
            className={`min-w-0 font-source text-[15px] ${MUTED} max-[720px]:col-span-full max-[720px]:col-start-2`}
          >
            <b className="font-semibold text-neutral-800">{cycle.stepTitle}</b>
            {" · "}
            {stepSubtitle(cycle.step, cycle)}
          </span>
        </button>

        <div className="ml-auto max-[720px]:ml-11">
          {cycle.step === LAST_STEP ? (
            <Link
              href="/admin/interview"
              className="font-source font-semibold text-[#0565CF] hover:underline"
            >
              Open Interview Dashboard →
            </Link>
          ) : (
            <button
              type="button"
              disabled={busy}
              onClick={() => onAction(cycle)}
              className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-full border-[1.5px] border-blue bg-blue px-[22px] py-[9px] font-source font-semibold text-white transition-colors hover:border-blue-600 hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-[0.45]"
            >
              {busy ? "Working…" : cycle.nextAction}
            </button>
          )}
        </div>
      </div>

      {open && (
        <div
          id={panelId}
          className="flex flex-col gap-5 border-t border-[#E3E3E3] py-5 pl-[52px] pr-6 max-[720px]:pl-5"
        >
          <div className="overflow-x-auto">
            <ol
              aria-label={`Stages for ${cycle.position}`}
              className="m-0 grid min-w-[600px] list-none grid-cols-5 gap-1.5 p-0"
            >
              {STAGES.map((name, i) => {
                const state =
                  i < stageIndex ? "done" : i === stageIndex ? "now" : "todo";
                const subtitle =
                  state === "done"
                    ? "Done"
                    : state === "now"
                    ? `Now · ${cycle.stepTitle}`
                    : i === STAGES.length - 1
                    ? "Whole term"
                    : UPCOMING[i];
                return (
                  <li
                    key={name}
                    aria-current={state === "now" ? "step" : undefined}
                    className="flex flex-col gap-0.5"
                  >
                    <i
                      className={`mb-2 block h-1.5 rounded-[3px] ${
                        state === "done"
                          ? DONE_BAR
                          : state === "now"
                          ? "bg-blue"
                          : "bg-[#E3E3E3]"
                      }`}
                    />
                    <span
                      className={`font-source font-semibold ${
                        state === "done"
                          ? DONE_TEXT
                          : state === "now"
                          ? "text-[#0565CF]"
                          : "text-neutral-800"
                      }`}
                    >
                      {name}
                    </span>
                    <span className={`font-source text-sm ${MUTED}`}>
                      {subtitle}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-5">
            <div>
              <ColumnHeading>{`Steps in ${stage}`}</ColumnHeading>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                {STEPS.map((s, idx) => {
                  if (s.stage !== stageIndex) return null;
                  const state =
                    idx < cycle.step
                      ? "done"
                      : idx === cycle.step
                      ? "now"
                      : "todo";
                  return (
                    <li
                      key={s.title}
                      className={`flex items-center gap-2.5 font-source text-[15px] ${
                        state === "now"
                          ? "font-semibold text-neutral-800"
                          : state === "todo"
                          ? MUTED
                          : "text-neutral-800"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`grid h-[18px] w-[18px] flex-none place-items-center rounded-full border-2 ${
                          state === "done"
                            ? "border-[#1B7A3A] bg-[#1B7A3A]"
                            : state === "now"
                            ? "border-blue"
                            : "border-[#E3E3E3]"
                        }`}
                      >
                        {state === "done" && (
                          <Check sx={{ fontSize: 12, color: "#fff" }} />
                        )}
                        {state === "now" && (
                          <span className="h-2 w-2 rounded-full bg-blue" />
                        )}
                      </span>
                      {s.title}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <ColumnHeading>This role</ColumnHeading>
              <dl className="m-0 grid grid-cols-[repeat(2,auto)] content-start gap-x-5 gap-y-1 font-source text-[15px]">
                <dt className={MUTED}>Applications</dt>
                <dd className="m-0 font-semibold tabular-nums">
                  {cycle.applicationCount}
                </dd>
                <dt className={MUTED}>Reviewers</dt>
                <dd className="m-0 font-semibold tabular-nums">
                  {cycle.reviewerCount}
                </dd>
                <dt className={MUTED}>Selected for interviews</dt>
                <dd className="m-0 font-semibold tabular-nums">
                  {cycle.selectedCount}
                </dd>
                <dt className={MUTED}>Interviewers</dt>
                <dd className="m-0 font-semibold tabular-nums">
                  {cycle.interviewerCount}
                </dd>
                {cycle.interviewStart && cycle.interviewEnd && (
                  <>
                    <dt className={MUTED}>Interview dates</dt>
                    <dd className="m-0 font-semibold tabular-nums">
                      {cycle.interviewStart} – {cycle.interviewEnd}
                    </dd>
                  </>
                )}
              </dl>
            </div>
          </div>
        </div>
      )}
    </article>
  );
};
