import { useState } from "react";
import { NextPageWithLayout } from "../../_app.page";
import { getSuperAdminLayout } from "@/components/layouts/AdminLayout";
import { Button } from "@/components/common/Button";
import { Loading } from "@/components/common/Loading";
import { Toast } from "@/components/common/Toast";
import { Tab, Tabs } from "@/components/dashboard/common/Tabs";
import useTermSettingsTerms from "@/APIClients/queries/useTermSettingsTerms";
import useTermCycles from "@/APIClients/queries/useTermCycles";
import useAdvanceTermCycle from "@/APIClients/mutations/useAdvanceTermCycle";
import useCleanupTerm from "@/APIClients/mutations/useCleanupTerm";
import useDepartments from "@/APIClients/queries/useDepartments";
import type { TermCycleResult } from "@/graphql/typeUtils";
import { ActionDialog, type DialogTarget } from "./_components/ActionDialog";
import { RoleCard } from "./_components/RoleCard";
import { TermSelector } from "./_components/TermSelector";

const messageOf = (e: unknown) =>
  e instanceof Error ? e.message : "Something went wrong.";

const ALL = "__all";
// Positions without a department are listed last, under "Other".
const OTHER = "__other";

const departmentOf = (cycle: TermCycleResult) => cycle.department ?? OTHER;

const TermSettings: NextPageWithLayout = () => {
  const {
    data: terms,
    loading: termsLoading,
    error: termsError,
    refetch: refetchTerms,
  } = useTermSettingsTerms();
  const [selectedTerm, setSelectedTerm] = useState<string>();
  // Default to the newest term until the user picks one.
  const term = selectedTerm ?? terms?.[0];
  const {
    data: cycles,
    loading,
    error: cyclesError,
    refetch,
  } = useTermCycles(term);
  const { advanceTermCycle } = useAdvanceTermCycle();
  const { cleanupTerm } = useCleanupTerm();

  const [selectedDepartment, setSelectedDepartment] = useState<string>(ALL);
  const [openRoles, setOpenRoles] = useState<Record<string, boolean>>({});
  const [dialog, setDialog] = useState<DialogTarget>();
  const [working, setWorking] = useState(false);
  const [dialogError, setDialogError] = useState<string>();
  const [toast, setToast] = useState<{
    title: string;
    description: string;
    severity: "success" | "error";
  }>();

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
    setDialog(undefined);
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
      const message = messageOf(e);
      // Refresh the cards whatever went wrong, so the page never keeps
      // showing a step another SuperAdmin has already moved past.
      const fresh = await refetch()
        .then((r) =>
          r.data?.termCycles.find((c) => c.position === cycle.position)
        )
        .catch(() => undefined);
      if (fresh && fresh.step !== cycle.step) {
        // The step changed under us: the dialog is describing an action that
        // no longer applies, so close it and surface the error as a toast.
        closeDialog();
        setToast({
          title: cycle.position,
          description: message,
          severity: "error",
        });
      } else {
        setDialogError(message);
      }
    } finally {
      setWorking(false);
    }
  };

  const confirmCleanup = async (t: string, confirmation: string) => {
    setWorking(true);
    setDialogError(undefined);
    try {
      const result = await cleanupTerm(t, confirmation);
      const deleted = result.data?.cleanupTerm ?? 0;
      // The term has no data left, so it drops out of the term list. Reload
      // the list and go back to the default (newest) term.
      await refetchTerms();
      setSelectedTerm(undefined);
      closeDialog();
      setToast({
        title: t,
        description: `${deleted} ${
          deleted === 1 ? "applicant" : "applicants"
        } deleted. Member accounts were kept.`,
        severity: "success",
      });
    } catch (e) {
      setDialogError(messageOf(e));
    } finally {
      setWorking(false);
    }
  };

  const tabs: Tab[] = [ALL, ...departments].map((key) => ({
    view: key,
    label: labelOf(key),
    count:
      key === ALL
        ? allCycles.length
        : allCycles.filter((c) => departmentOf(c) === key).length,
    unit: { singular: "role", plural: "roles" },
  }));

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-surface-muted">
      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-5 px-4 pb-16 pt-8">
        <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-1.5">
            <h1 className="m-0 font-poppins text-[28px] font-semibold text-blue">
              Term Settings
            </h1>
            <p className="m-0 max-w-[65ch] font-source text-neutral-500">
              Move each role through the recruitment cycle. Roles move
              independently. Only SuperAdmins can see this page.
            </p>
          </div>
          <TermSelector
            terms={terms ?? []}
            value={term}
            onChange={setSelectedTerm}
          />
        </div>

        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          {/* The button wraps below before the tabs get squeezed; the tabs
              scroll if even a full row is too narrow for them. */}
          <div className="min-w-0 flex-[1_1_600px] overflow-x-auto">
            <Tabs
              activeView={departmentFilter}
              onViewChange={setSelectedDepartment}
              tabs={tabs}
            />
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={toggleAll}
            disabled={visible.length === 0}
          >
            {allOpen ? "Collapse all" : "Expand all"}
          </Button>
        </div>

        {termsError || cyclesError ? (
          <div
            role="alert"
            className="rounded border border-alert-errorBorder bg-red-50 px-4 py-3 text-sm text-alert-errorText"
          >
            Failed to load term settings.
          </div>
        ) : (termsLoading || loading) && !cycles ? (
          <Loading />
        ) : !term ? (
          <p className="rounded-lg border border-dashed border-neutral-200 bg-white p-8 text-center font-source text-neutral-500">
            No terms found. Import applicants to create one.
          </p>
        ) : visible.length === 0 ? (
          <p className="rounded-lg border border-dashed border-neutral-200 bg-white p-8 text-center font-source text-neutral-500">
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
                  <h2 className="m-0 mt-2 font-source text-xs font-semibold uppercase tracking-wider text-neutral-500">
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
            className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-lg border border-red-200 bg-white p-6"
          >
            <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-1.5">
              <h2
                id="cleanup-heading"
                className="m-0 font-poppins text-xl font-medium text-neutral-800"
              >
                Clean up {term}
              </h2>
              <p className="m-0 max-w-[75ch] font-source text-neutral-500">
                Deletes every application, review, interview group and
                delegation for {term}, for all roles. Member accounts are kept.
                Export the Review and Interview dashboards first if you want a
                record.
              </p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={working}
              onClick={() => setDialog({ kind: "cleanup", term })}
            >
              Clean up term…
            </Button>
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
        onClose={() => setToast(undefined)}
      />
    </div>
  );
};

TermSettings.getLayout = getSuperAdminLayout;

export default TermSettings;
