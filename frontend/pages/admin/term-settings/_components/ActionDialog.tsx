import { useState } from "react";
import Dialog from "@mui/material/Dialog";
import type { TermCycleResult } from "@/graphql/typeUtils";
import { START_INTERVIEWS_STEP, STEP_EFFECTS } from "./constants";

export type DialogTarget =
  | { kind: "step"; cycle: TermCycleResult }
  | { kind: "cleanup"; term: string };

type Props = {
  target: DialogTarget | null;
  working: boolean;
  error?: string;
  onCancel: () => void;
  onConfirmStep: (
    cycle: TermCycleResult,
    dates?: { interviewStart: string; interviewEnd: string }
  ) => void;
  onConfirmCleanup: (term: string, confirmation: string) => void;
};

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

  const title = isCleanup
    ? `Clean up ${target.term}?`
    : `${target.cycle.nextAction} for ${target.cycle.position}?`;
  const effect = isCleanup ? undefined : STEP_EFFECTS[target.cycle.step];

  return (
    <Dialog
      open
      onClose={working ? undefined : onCancel}
      PaperProps={{
        sx: {
          borderRadius: "12px",
          width: "100%",
          maxWidth: 544,
          boxShadow: "0 8px 32px rgba(0,0,0,.18)",
        },
      }}
    >
      <div className="flex flex-col gap-[18px] p-7 font-source">
        <h2
          className={`m-0 font-poppins text-[22px] font-semibold ${
            isCleanup ? "text-[#B3261E]" : "text-blue"
          }`}
        >
          {title}
        </h2>
        {isCleanup ? (
          <>
            <p className="m-0 text-[#5A5A5A]">
              This permanently deletes all recruitment data for {target.term},
              for every role: applications, applicant records, reviews,
              interview groups and delegations. Member accounts are kept.
            </p>
            <div className="rounded-lg bg-[#FFF1D6] px-4 py-3.5">
              <p className="m-0 text-sm font-semibold text-[#8A5200]">
                Export first
              </p>
              <ul className="mb-0 mt-1.5 flex list-disc flex-col gap-1 pl-5 text-[15px]">
                <li>Review Dashboard → Export</li>
                <li>Interview Dashboard → Export</li>
              </ul>
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="cleanup-confirm"
                className="text-sm font-semibold"
              >
                Type {target.term} to confirm
              </label>
              <input
                id="cleanup-confirm"
                value={typed}
                autoComplete="off"
                spellCheck={false}
                onChange={(e) => setTyped(e.target.value)}
                className="min-h-[44px] w-full rounded border border-[#9E9E9E] bg-white px-3 py-2.5"
              />
            </div>
          </>
        ) : (
          effect && (
            <>
              <p className="m-0 text-[#5A5A5A]">{effect.description}</p>
              <div className="rounded-lg bg-blue-50 px-4 py-3.5">
                <p className="m-0 text-sm font-semibold">What happens</p>
                <ul className="mb-0 mt-1.5 flex list-disc flex-col gap-1 pl-5 text-[15px]">
                  {effect.effects.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            </>
          )
        )}
        {needsDates && (
          <div className="flex flex-wrap gap-3">
            <div className="flex min-w-[180px] flex-[1_1_180px] flex-col gap-1.5">
              <label
                htmlFor="interviews-start"
                className="text-sm font-semibold"
              >
                Interviews start
              </label>
              <input
                id="interviews-start"
                type="date"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className="min-h-[44px] w-full rounded border border-[#9E9E9E] bg-white px-3 py-2.5"
              />
            </div>
            <div className="flex min-w-[180px] flex-[1_1_180px] flex-col gap-1.5">
              <label htmlFor="interviews-end" className="text-sm font-semibold">
                Interviews end
              </label>
              <input
                id="interviews-end"
                type="date"
                value={end}
                min={start || undefined}
                onChange={(e) => setEnd(e.target.value)}
                className="min-h-[44px] w-full rounded border border-[#9E9E9E] bg-white px-3 py-2.5"
              />
            </div>
          </div>
        )}
        {error && (
          <p
            role="alert"
            className="m-0 rounded-lg border border-[#F2C4C0] bg-[#FDECEA] px-4 py-3 text-sm text-[#B3261E]"
          >
            {error}
          </p>
        )}
        <p className="m-0 text-sm text-[#5A5A5A]">You can&apos;t undo this.</p>
        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            disabled={working}
            onClick={onCancel}
            className="min-h-[44px] cursor-pointer rounded-full border-[1.5px] border-blue bg-white px-[22px] py-[9px] font-semibold text-[#0565CF] hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-[0.45]"
          >
            Cancel
          </button>
          <button
            type="button"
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
            className={`min-h-[44px] cursor-pointer rounded-full border-[1.5px] px-[22px] py-[9px] font-semibold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-[0.45] ${
              isCleanup
                ? "border-[#B3261E] bg-[#B3261E] hover:enabled:border-[#951F19] hover:enabled:bg-[#951F19]"
                : "border-blue bg-blue hover:enabled:border-blue-600 hover:enabled:bg-blue-600"
            }`}
          >
            {working
              ? "Working…"
              : isCleanup
              ? "Delete recruitment data"
              : target.cycle.nextAction}
          </button>
        </div>
      </div>
    </Dialog>
  );
};
