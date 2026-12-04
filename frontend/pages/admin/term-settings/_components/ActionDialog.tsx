import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Dialogue } from "@/components/common/Dialogue";
import type { TermCycleResult } from "@/graphql/typeUtils";
import { START_INTERVIEWS_STEP, STEP_EFFECTS } from "./constants";

export type DialogTarget =
  | { kind: "step"; cycle: TermCycleResult }
  | { kind: "cleanup"; term: string };

type Props = {
  target?: DialogTarget;
  working: boolean;
  error?: string;
  onCancel: () => void;
  onConfirmStep: (
    cycle: TermCycleResult,
    dates?: { interviewStart: string; interviewEnd: string }
  ) => void;
  onConfirmCleanup: (term: string, confirmation: string) => void;
};

const INPUT_CLASS =
  "h-11 w-full rounded border border-input bg-white px-3 font-source text-sm text-neutral-800";

const InfoList = ({
  heading,
  items,
  className,
}: {
  heading: string;
  items: readonly string[];
  className: string;
}) => (
  <div className={`rounded-lg px-4 py-3 text-left ${className}`}>
    <p className="m-0 font-source text-sm font-semibold">{heading}</p>
    <ul className="mb-0 mt-1.5 flex list-disc flex-col gap-1 pl-5 font-source text-sm">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

export const ActionDialog = ({
  target,
  working,
  error,
  onCancel,
  onConfirmStep,
  onConfirmCleanup,
}: Props) => {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [typed, setTyped] = useState("");

  if (!target) return null;

  const isCleanup = target.kind === "cleanup";
  const needsDates =
    target.kind === "step" && target.cycle.step === START_INTERVIEWS_STEP;
  const datesValid = !needsDates || (!!start && !!end && end >= start);
  const canConfirm =
    !working && (isCleanup ? typed.trim() === target.term : datesValid);

  const effect = isCleanup ? undefined : STEP_EFFECTS[target.cycle.step];

  return (
    <Dialogue
      open
      onClose={onCancel}
      header={
        isCleanup
          ? `Clean up ${target.term}?`
          : `${target.cycle.nextAction} for ${target.cycle.position}?`
      }
      text={
        isCleanup
          ? `This permanently deletes all recruitment data for ${target.term}, for every role: applications, applicant records, reviews, interview groups and delegations. Member accounts are kept.`
          : effect?.description ?? ""
      }
      errorText={error}
      width="480px"
      className="gap-4 !p-8"
      actionsClassName="!mt-4 !h-auto"
    >
      <div className="flex w-full flex-col gap-4">
        {isCleanup ? (
          <>
            <InfoList
              heading="Export first"
              items={["Review Dashboard → Export", "Interview Dashboard → Export"]}
              className="bg-yellow-50"
            />
            <div className="flex flex-col gap-1.5 text-left">
              <label
                htmlFor="cleanup-confirm"
                className="font-source text-sm font-semibold"
              >
                Type {target.term} to confirm
              </label>
              <input
                id="cleanup-confirm"
                value={typed}
                autoComplete="off"
                spellCheck={false}
                onChange={(e) => setTyped(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </>
        ) : (
          effect && (
            <InfoList
              heading="What happens"
              items={effect.effects}
              className="bg-blue-50"
            />
          )
        )}
        {needsDates && (
          <div className="flex flex-wrap gap-3 text-left">
            <div className="flex min-w-[180px] flex-[1_1_180px] flex-col gap-1.5">
              <label
                htmlFor="interviews-start"
                className="font-source text-sm font-semibold"
              >
                Interviews start
              </label>
              <input
                id="interviews-start"
                type="date"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div className="flex min-w-[180px] flex-[1_1_180px] flex-col gap-1.5">
              <label
                htmlFor="interviews-end"
                className="font-source text-sm font-semibold"
              >
                Interviews end
              </label>
              <input
                id="interviews-end"
                type="date"
                value={end}
                min={start || undefined}
                onChange={(e) => setEnd(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </div>
        )}
        <p className="m-0 text-center font-source text-sm text-neutral-500">
          You can&apos;t undo this.
        </p>
        <div className="flex justify-center gap-4">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={working}
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={!canConfirm}
            onClick={() =>
              isCleanup
                ? onConfirmCleanup(target.term, typed.trim())
                : onConfirmStep(
                    target.cycle,
                    needsDates
                      ? { interviewStart: start, interviewEnd: end }
                      : undefined
                  )
            }
          >
            {working
              ? "Working…"
              : isCleanup
              ? "Delete recruitment data"
              : target.cycle.nextAction}
          </Button>
        </div>
      </div>
    </Dialogue>
  );
};
