import { useState } from "react";
import { NextPageWithLayout } from "../../_app.page";
import { getSuperAdminLayout } from "@/components/layouts/AdminLayout";
import { Toast } from "@/components/common/Toast";
import useTermSettingsTerms from "@/APIClients/queries/useTermSettingsTerms";
import useTermCycles from "@/APIClients/queries/useTermCycles";
import useAdvanceTermCycle from "@/APIClients/mutations/useAdvanceTermCycle";
import useCleanupTerm from "@/APIClients/mutations/useCleanupTerm";
import useDepartments from "@/APIClients/queries/useDepartments";
import type { TermCycleResult } from "@/graphql/typeUtils";
import { ActionDialog, type DialogTarget } from "./_components/ActionDialog";
import { RoleCard } from "./_components/RoleCard";

const messageOf = (e: unknown) =>
  e instanceof Error ? e.message : "Something went wrong.";

const ALL = "__all";
// Positions without a department are listed last, under "Other".
const OTHER = "__other";

const departmentOf = (cycle: TermCycleResult) => cycle.department ?? OTHER;

const TermSettings: NextPageWithLayout = () => {
  const { data: terms, loading: termsLoading } = useTermSettingsTerms();
  const [selectedTerm, setSelectedTerm] = useState<string>();
  // Default to the newest term until the user picks one.
  const term = selectedTerm ?? terms?.[0];
  const { data: cycles, loading, refetch } = useTermCycles(term);
  const { advanceTermCycle } = useAdvanceTermCycle();
  const { cleanupTerm } = useCleanupTerm();

  const [selectedDepartment, setSelectedDepartment] = useState<string>(ALL);
  const [openRoles, setOpenRoles] = useState<Record<string, boolean>>({});
  const [dialog, setDialog] = useState<DialogTarget | null>(null);
  const [working, setWorking] = useState(false);
  const [dialogError, setDialogError] = useState<string>();
  const [toast, setToast] = useState<{
    title: string;
    description: string;
    severity: "success" | "error";
  } | null>(null);

  const { data: departmentList } = useDepartments();

  const allCycles = cycles ?? [];
  // Departments come from the shared departments table (slug + display name),
  // in its order, with "Other" last.
  const labelOf = (key: string) =>
    key === ALL
      ? "All"
      : key === OTHER
      ? "Other"
      : departmentList?.find((d) => d.slug === key)?.name ?? key;
  const rankOf = (key: string) => {
    if (key === OTHER) return Number.MAX_SAFE_INTEGER;
    const i = departmentList?.findIndex((d) => d.slug === key) ?? -1;
    return i === -1 ? Number.MAX_SAFE_INTEGER - 1 : i;
  };
  const departments = Array.from(new Set(allCycles.map(departmentOf))).sort(
    (a, b) => rankOf(a) - rankOf(b) || labelOf(a).localeCompare(labelOf(b))
  );
  // Fall back to "All" if the chosen department has no roles in this term.
  const departmentFilter = departments.includes(selectedDepartment)
    ? selectedDepartment
    : ALL;
  const visible = allCycles.filter(
    (c) => departmentFilter === ALL || departmentOf(c) === departmentFilter
  );
  const visibleDepartments = departments.filter((d) =>
    visible.some((c) => departmentOf(c) === d)
  );
  const roleKey = (c: TermCycleResult) => `${c.term}:${c.position}`;
  const allOpen =
    visible.length > 0 && visible.every((c) => openRoles[roleKey(c)]);

  const toggleAll = () =>
    setOpenRoles((prev) => ({
      ...prev,
      ...Object.fromEntries(visible.map((c) => [roleKey(c), !allOpen])),
    }));

  const closeDialog = () => {
    setDialog(null);
    setDialogError(undefined);
  };

  const confirmStep = async (
    cycle: TermCycleResult,
    dates?: { interviewStart: string; interviewEnd: string }
  ) => {
    setWorking(true);
    setDialogError(undefined);
    try {
      await advanceTermCycle({
        term: cycle.term,
        position: cycle.position,
        expectedStep: cycle.step,
        ...dates,
      });
      await refetch();
      closeDialog();
      setToast({
        title: `${cycle.position}`,
        description: `${cycle.nextAction} done.`,
        severity: "success",
      });
    } catch (e) {
      setDialogError(messageOf(e));
    } finally {
      setWorking(false);
    }
  };

  const confirmCleanup = async (t: string, confirmation: string) => {
    setWorking(true);
    setDialogError(undefined);
    try {
      await cleanupTerm(t, confirmation);
      await refetch();
      closeDialog();
      setToast({
        title: t,
        description: "Recruitment data deleted. Member accounts were kept.",
        severity: "success",
      });
    } catch (e) {
      setDialogError(messageOf(e));
    } finally {
      setWorking(false);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#FAFAFA]">
      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-5 px-4 pb-16 pt-8">
        <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-1.5">
            <h1 className="m-0 font-poppins text-[28px] font-semibold text-blue">
              Term Settings
            </h1>
            <p className="m-0 max-w-[65ch] font-source text-[#5A5A5A]">
              Move each role through the recruitment cycle. Roles move
              independently. Only SuperAdmins can see this page.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="term" className="font-source text-sm font-semibold">
              Term
            </label>
            <select
              id="term"
              value={term ?? ""}
              onChange={(e) => setSelectedTerm(e.target.value)}
              className="min-h-[44px] w-[220px] max-w-full rounded border border-[#9E9E9E] bg-white px-3 py-2.5 font-source"
            >
              {(terms ?? []).map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div
            role="group"
            aria-label="Filter by department"
            className="flex flex-wrap gap-2"
          >
            {[ALL, ...departments].map((name) => {
              const n =
                name === ALL
                  ? allCycles.length
                  : allCycles.filter((c) => departmentOf(c) === name).length;
              const pressed = departmentFilter === name;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setSelectedDepartment(name)}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 font-source text-[15px] font-semibold ${
                    pressed
                      ? "border-blue bg-blue text-white"
                      : "border-[#E3E3E3] bg-white text-neutral-800 hover:border-blue"
                  }`}
                >
                  {labelOf(name)}
                  <span className="font-normal tabular-nums opacity-85">
                    {n}
                  </span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={toggleAll}
            disabled={visible.length === 0}
            className="min-h-[40px] cursor-pointer rounded-md px-2 py-1.5 font-source text-[15px] font-semibold text-[#0565CF] hover:underline disabled:opacity-50"
          >
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>

        {(termsLoading || loading) && !cycles ? (
          <p className="font-source text-sm">Loading…</p>
        ) : !term ? (
          <p className="rounded-lg border border-dashed border-[#E3E3E3] bg-white p-8 text-center font-source text-[#5A5A5A]">
            No terms found. Import applicants to create one.
          </p>
        ) : visible.length === 0 ? (
          <p className="rounded-lg border border-dashed border-[#E3E3E3] bg-white p-8 text-center font-source text-[#5A5A5A]">
            No roles for {term}.
          </p>
        ) : (
          <div className="flex flex-col gap-5">
            {visibleDepartments.map((department) => {
              const roles = visible.filter(
                (c) => departmentOf(c) === department
              );
              return (
                <section
                  key={department}
                  aria-label={labelOf(department)}
                  className="flex flex-col gap-2.5"
                >
                  <h2 className="m-0 mt-2 font-source text-[13px] font-semibold uppercase tracking-[0.06em] text-[#5A5A5A]">
                    {labelOf(department)} · {roles.length}{" "}
                    {roles.length === 1 ? "role" : "roles"}
                  </h2>
                  {roles.map((cycle) => (
                    <RoleCard
                      key={cycle.position}
                      cycle={cycle}
                      busy={working}
                      open={!!openRoles[roleKey(cycle)]}
                      onToggle={() =>
                        setOpenRoles((prev) => ({
                          ...prev,
                          [roleKey(cycle)]: !prev[roleKey(cycle)],
                        }))
                      }
                      onAction={(c) => setDialog({ kind: "step", cycle: c })}
                    />
                  ))}
                </section>
              );
            })}
          </div>
        )}

        {term && (
          <section
            aria-labelledby="cleanup-heading"
            className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-lg border border-[#F2C4C0] bg-white p-6"
          >
            <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-1.5">
              <h2
                id="cleanup-heading"
                className="m-0 font-poppins text-xl font-medium text-neutral-800"
              >
                Clean up {term}
              </h2>
              <p className="m-0 max-w-[75ch] font-source text-[#5A5A5A]">
                Deletes every application, review, interview group and
                delegation for {term}, for all roles. Member accounts are kept.
                Export the Review and Interview dashboards first if you want a
                record.
              </p>
            </div>
            <button
              type="button"
              disabled={working}
              onClick={() => setDialog({ kind: "cleanup", term })}
              className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-full border-[1.5px] border-[#B3261E] bg-white px-[22px] py-[9px] font-source font-semibold text-[#B3261E] transition-colors hover:bg-[#FDECEA] disabled:cursor-not-allowed disabled:opacity-[0.45]"
            >
              Clean up term…
            </button>
          </section>
        )}
      </main>

      <ActionDialog
        // Remount per target so the date and confirmation inputs start empty.
        key={
          dialog
            ? dialog.kind === "step"
              ? dialog.cycle.position
              : "cleanup"
            : "closed"
        }
        target={dialog}
        working={working}
        error={dialogError}
        onCancel={closeDialog}
        onConfirmStep={confirmStep}
        onConfirmCleanup={confirmCleanup}
      />
      <Toast
        open={!!toast}
        title={toast?.title ?? ""}
        description={toast?.description ?? ""}
        severity={toast?.severity}
        onClose={() => setToast(null)}
      />
    </div>
  );
};

TermSettings.getLayout = getSuperAdminLayout;

export default TermSettings;
