import Check from "@mui/icons-material/Check";
import { Button } from "@/components/common/Button";
import { CollapsibleRow } from "@/components/common/CollapsibleRow";
import { DashboardStatusChip } from "@/components/dashboard/common";
import type { TermCycleResult } from "@/graphql/typeUtils";
import {
  LAST_STEP,
  STAGE_OPTIONS,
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

const ColumnHeading = ({ children }: { children: string }) => (
  <p className="mb-2 font-source text-xs font-semibold uppercase tracking-wider text-neutral-500">
    {children}
  </p>
);

export const RoleCard = ({ cycle, busy, open, onToggle, onAction }: Props) => {
  const stageIndex = STEPS[cycle.step].stage;
  const stage = STAGES[stageIndex];

  return (
    <CollapsibleRow
      title={{ text: cycle.position }}
      subtitles={[
        {
          text: `${stageIndex + 1} of ${STAGES.length}`,
          leftSlot: (
            <DashboardStatusChip
              value={stage}
              options={STAGE_OPTIONS}
              readOnly
              outlined={false}
              fitSelectedContent
            />
          ),
        },
        { text: `${cycle.stepTitle} · ${stepSubtitle(cycle.step, cycle)}` },
      ]}
      actions={
        cycle.step === LAST_STEP ? (
          <Button
            variant="secondary"
            size="sm"
            href="/admin/interview"
            type="button"
          >
            Open Interview Dashboard →
          </Button>
        ) : (
          <Button
            type="button"
            size="sm"
            className="min-w-[230px]"
            disabled={busy}
            onClick={() => onAction(cycle)}
          >
            {cycle.nextAction}
          </Button>
        )
      }
      toggleLabel={`Details for ${cycle.position}`}
      open={open}
      onOpenChange={onToggle}
    >
      <div className="flex flex-col gap-5 p-6">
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
                        ? "bg-green-700"
                        : state === "now"
                        ? "bg-blue"
                        : "bg-neutral-100"
                    }`}
                  />
                  <span
                    className={`font-source font-semibold ${
                      state === "done"
                        ? "text-green-900"
                        : state === "now"
                        ? "text-blue"
                        : "text-neutral-800"
                    }`}
                  >
                    {name}
                  </span>
                  <span className="font-source text-sm text-neutral-500">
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
                        ? "text-neutral-500"
                        : "text-neutral-800"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`grid h-[18px] w-[18px] flex-none place-items-center rounded-full border-2 ${
                        state === "done"
                          ? "border-green-700 bg-green-700"
                          : state === "now"
                          ? "border-blue"
                          : "border-neutral-100"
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
              <dt className="text-neutral-500">Applications</dt>
              <dd className="m-0 font-semibold tabular-nums">
                {cycle.applicationCount}
              </dd>
              <dt className="text-neutral-500">Reviewers</dt>
              <dd className="m-0 font-semibold tabular-nums">
                {cycle.reviewerCount}
              </dd>
              <dt className="text-neutral-500">Selected for interviews</dt>
              <dd className="m-0 font-semibold tabular-nums">
                {cycle.selectedCount}
              </dd>
              <dt className="text-neutral-500">Interviewers</dt>
              <dd className="m-0 font-semibold tabular-nums">
                {cycle.interviewerCount}
              </dd>
              {cycle.interviewStart && cycle.interviewEnd && (
                <>
                  <dt className="text-neutral-500">Interview dates</dt>
                  <dd className="m-0 font-semibold tabular-nums">
                    {cycle.interviewStart} – {cycle.interviewEnd}
                  </dd>
                </>
              )}
            </dl>
          </div>
        </div>
      </div>
    </CollapsibleRow>
  );
};
