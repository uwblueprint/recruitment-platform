import { InterviewDashboardSidePanel } from "./_components/side-panel/InterviewDashboardSidePanel";
import { InterviewDashboardToolbar } from "./_components/InterviewDashboardToolbar";
import { InterviewConflictInfoDialogue } from "./_components/dialogues/InterviewConflictInfoDialogue";
import { ReassignInterviewerDialogue } from "./_components/dialogues/ReassignInterviewerDialogue";
import { DashboardTable } from "@/components/dashboard/table";
import { DASHBOARD_ENUM, DashboardSwitcher } from "@/components/dashboard/common/DashboardSwitcher";
import {
  COLUMN_ID_TO_SORT_BY,
  createInterviewDashboardColumns,
  wasReportedAsUnresponsivePartner,
} from "@/components/dashboard/interview-dashboard/columns";
import {
  FilterCategoryVariant,
  type SelectedFilters,
} from "@/components/dashboard/filters";
import useInterviewDashboard from "@/APIClients/queries/useInterviewDashboard";
import useDashboardFilterOptions from "@/APIClients/queries/useDashboardFilterOptions";
import {
  ApplicationStatus,
  DashboardView,
  type InterviewDashboardFilters,
  type InterviewDashboardResult,
} from "@/graphql/typeUtils";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import useDashboardDepartment from "@/hooks/useDashboardDepartment";
import {
  OnChangeFn,
  RowSelectionState,
  SortingState,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { NextPageWithLayout } from "../../_app.page";
import { getAdminLayout } from "@/components/layouts/AdminLayout";
import { Tab, Tabs } from "@/components/dashboard/common/Tabs";
import useInterviewDashboardCounts from "@/APIClients/queries/useInterviewDashboardCounts";
import { Toast } from "@/components/common/Toast";
import { BulkStatusConfirmationDialogue } from "@/components/dashboard/review-dashboard/BulkStatusConfirmationDialogue";
import { BulkAction } from "../review/_components/bulkStatusActions";
import useBulkStatusAction from "../review/_components/hooks/useBulkStatusAction";

type InterviewerReassignmentTarget = {
  applicantRecordId: string;
  position: string;
  interviewerId: string;
  interviewerName: string;
  assignedInterviewerIds: string[];
  acknowledgesNoResponse: boolean;
};

const personName = (firstName: string, lastName: string) =>
  `${firstName} ${lastName}`;

const applicantNoResponseText = (row: InterviewDashboardResult) =>
  `The interviewee, ${personName(
    row.firstName,
    row.lastName,
  )}, has not responded to interview invite.`;

const DEFAULT_RESULTS_PER_PAGE = 25;
const SEARCH_DEBOUNCE_MS = 500;

// The interview dashboard only lists these statuses, so offering the rest as
// filters would only ever produce an empty table.
const INTERVIEW_APPLICATION_STATUSES: string[] = [
  ApplicationStatus.Interviewed,
  ApplicationStatus.Selected,
  ApplicationStatus.Offered,
];

const INTERVIEW_SCORE_RANGES = [
  { value: "gt_15", label: "> 15" },
  { value: "10_15", label: "10 - 15" },
  { value: "5_10", label: "5 - 10" },
  { value: "lt_5", label: "< 5" },
];

interface InterviewDashboardProps {
  department?: string;
}

const InterviewDashboard = ({ department }: InterviewDashboardProps) => {
  const [pageNumber, setPageNumber] = useState(1);
  const [resultsPerPage, setResultsPerPage] = useState(
    DEFAULT_RESULTS_PER_PAGE
  );
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  // Tracked by id rather than position so a refetch that reorders or replaces
  // the rows can't silently swap which applicant the side panel shows.
  const [activeId, setActiveId] = useState<string | undefined>(undefined);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>({});
  const [search, setSearch] = useState("");
  const [interviewerReassignmentTarget, setInterviewerReassignmentTarget] =
    useState<InterviewerReassignmentTarget | null>(null);
  const [conflictInfoText, setConflictInfoText] = useState<string | null>(null);

  // The query fires on the settled text; the input keeps the raw value.
  const debouncedSearch = useDebouncedValue(search, SEARCH_DEBOUNCE_MS);

   const [activeView, setActiveView] = useState<DashboardView>(
    DashboardView.All
  );

  const handleViewChange = (view: string) => {
    const dashboardView = Object.values(DashboardView).find((value) => value === view);
    if (!dashboardView) return;
    setActiveView(dashboardView);
    setPageNumber(1);
    setRowSelection({});
    setActiveId(undefined);
  };

  // The table is single-sort, so only the first SortingState entry is used.
  // Unsortable columns are absent from COLUMN_ID_TO_SORT_BY, so sortBy is
  // undefined and the backend falls back to its default order.
  const activeSort = sorting[0];
  const sortBy = activeSort ? COLUMN_ID_TO_SORT_BY[activeSort.id] : undefined;
  const sortAscending = activeSort ? !activeSort.desc : undefined;

  const { data: filterOptions } = useDashboardFilterOptions({ department });

  const filterCategories = useMemo(() => {
    if (!filterOptions) return [];
    return [
      { key: "position", label: "Role", options: filterOptions.positions },
      {
        key: "applicationStatus",
        label: "Application Status",
        options: filterOptions.applicationStatuses
          .filter((option) => INTERVIEW_APPLICATION_STATUSES.includes(option.value))
          .map((option) =>
            option.value === ApplicationStatus.Offered
              ? { ...option, label: "Offer" }
              : option
          ),
      },
      {
        key: "skillCategory",
        label: "Skill Category",
        options: filterOptions.skillCategories,
      },
      {
        key: "scoreRange",
        label: "Score",
        options: INTERVIEW_SCORE_RANGES,
        chipPrefix: "Score",
      },
      { key: "year", label: "Year", options: filterOptions.years },
      {
        key: "bookmarked",
        label: "Bookmarked",
        options: filterOptions.bookmarked,
        variant: FilterCategoryVariant.Toggle,
      },
    ];
  }, [filterOptions]);

  // convert SelectedFilters to InterviewDashboardFilters for the backend
  const backendFilters = useMemo(
    (): InterviewDashboardFilters => ({
      department,
      search: debouncedSearch.trim() ? debouncedSearch : undefined,
      positions: selectedFilters.position?.length
        ? selectedFilters.position
        : undefined,
      applicationStatuses: selectedFilters.applicationStatus?.length
        ? (selectedFilters.applicationStatus as InterviewDashboardFilters["applicationStatuses"])
        : undefined,
      skillCategories: selectedFilters.skillCategory?.length
        ? (selectedFilters.skillCategory as InterviewDashboardFilters["skillCategories"])
        : undefined,
      scoreRanges: selectedFilters.scoreRange?.length
        ? selectedFilters.scoreRange
        : undefined,
      years: selectedFilters.year?.length ? selectedFilters.year : undefined,
      bookmarked: selectedFilters.bookmarked?.includes("true")
        ? true
        : undefined,
    }),
    [department, selectedFilters, debouncedSearch]
  );
  // The department is the page's scope, not a filter the admin picked.
  const hasActiveFilters = Object.entries(backendFilters).some(
    ([key, value]) => key !== "department" && value !== undefined
  );

  const {
    data,
    previousData,
    loading: isLoading,
    error,
    refetch,
  } = useInterviewDashboard({
    pageNumber,
    resultsPerPage,
    sortBy,
    sortAscending,
    view: activeView,
    filters: backendFilters,
  });
  const rows = error
    ? []
    : data ?? (isLoading ? previousData : undefined) ?? [];
  const hasError = !!error;

  const activeIndex =
    activeId !== undefined
      ? rows.findIndex((row) => row.applicantRecordId === activeId)
      : -1;
  const activeRow: InterviewDashboardResult | undefined = rows[activeIndex];

  const handleResultsPerPageChange = (nextResultsPerPage: number) => {
    setResultsPerPage(nextResultsPerPage);
    setPageNumber(1);
    setRowSelection({});
    setActiveId(undefined);
  };

  // The side panel only walks the current page, so a page change closes it
  // rather than leaving it on an applicant who is about to leave the table.
  const handlePageChange = (nextPageNumber: number) => {
    setPageNumber(nextPageNumber);
    setRowSelection({});
    setActiveId(undefined);
  };

  // Changing the sort reorders the whole result set, so return to the first page.
  const handleSortingChange: OnChangeFn<SortingState> = (updater) => {
    setSorting(updater);
    setPageNumber(1);
    setRowSelection({});
    setActiveId(undefined);
  };

  // Filtering and searching change which rows exist, so return to the first
  // page and drop any selection or open side panel tied to the old rows.
  const resetForNewResults = () => {
    setPageNumber(1);
    setRowSelection({});
    setActiveId(undefined);
  };

  const handleFilterCategoryChange = (
    categoryKey: string,
    values: string[]
  ) => {
    setSelectedFilters((prev) => ({ ...prev, [categoryKey]: values }));
    resetForNewResults();
  };

  const handleRemoveFilter = (categoryKey: string, value: string) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [categoryKey]: (prev[categoryKey] ?? []).filter((v) => v !== value),
    }));
    resetForNewResults();
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    resetForNewResults();
  };

  const {
    counts: tabCounts,
    error: countsError,
    refetch: refetchCounts,
  } = useInterviewDashboardCounts(backendFilters);

  const columns = useMemo(
    () =>
      createInterviewDashboardColumns({
        onApplicantClick: (row) => {
          setConflictInfoText(applicantNoResponseText(row));
        },
        onInterviewerClick: (row, interviewer) => {
          setInterviewerReassignmentTarget({
            applicantRecordId: row.applicantRecordId,
            position: row.position,
            interviewerId: interviewer.userInfo.id,
            interviewerName: `${interviewer.userInfo.firstName} ${interviewer.userInfo.lastName}`,
            assignedInterviewerIds: row.interviewers.map(
              (item) => item.userInfo.id,
            ),
            acknowledgesNoResponse: wasReportedAsUnresponsivePartner(
              row,
              interviewer,
            ),
          });
        },
      }),
    [],
  );

  const refreshDashboard = () => {
    void refetch().catch(() => {});
    void refetchCounts().catch(() => {});
  };

  const selectedRows = rows.filter(
    (row) => rowSelection[row.applicantRecordId]
  );

  const {
    dialogue: bulkActionDialogue,
    openBulkAction,
    toast: bulkActionToast,
    dismissToast: dismissBulkActionToast,
  } = useBulkStatusAction({
    onSuccess: () => {
      setRowSelection({});
      refreshDashboard();
    },
  });

  const handleBulkAction = (action: BulkAction) =>
    openBulkAction(
      action,
      selectedRows.map((row) => ({
        id: row.applicantRecordId,
        name: `${row.firstName} ${row.lastName}`,
        position: row.position,
        totalScore: row.interviewScore ?? null,
        maxScore: 20,
      }))
    );

  const INTERVIEW_DASHBOARD_TABS_UNIT = { singular: "Entry", plural: "Entries" };
  const tabs: Tab[] = [
    { view: DashboardView.All, label: "All Applicants", count: tabCounts[DashboardView.All], unit: INTERVIEW_DASHBOARD_TABS_UNIT },
    { view: DashboardView.Shortlisted, label: "Shortlisted", count: tabCounts[DashboardView.Shortlisted], unit: INTERVIEW_DASHBOARD_TABS_UNIT },
    { view: DashboardView.Conflicts, label: "Conflicts", count: tabCounts[DashboardView.Conflicts], unit: INTERVIEW_DASHBOARD_TABS_UNIT },
  ];

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <main className="flex min-h-0 flex-1 flex-col gap-5 overflow-hidden px-6 py-5">
        <DashboardSwitcher
          currentDashboard={DASHBOARD_ENUM.INTERVIEW}
          department={department}
        />

        {hasError ? (
          <div className="rounded border border-alert-errorBorder bg-red-50 px-4 py-3 text-sm text-alert-errorText">
            Failed to load interview dashboard
          </div>
        ) : null}

        {countsError ? (
          <p role="alert" className="text-sm text-alert-errorText">
            Failed to load dashboard counts.
          </p>
        ) : null}

        <Tabs
          activeView={activeView}
          onViewChange={handleViewChange}
          selectedCount={Object.keys(rowSelection).length}
          onClearAll={() => setRowSelection({})}
          tabs={tabs}
        />

        <InterviewDashboardToolbar
          search={{ value: search, onChange: handleSearchChange }}
          filters={{
            categories: filterCategories,
            selected: selectedFilters,
            onChange: handleFilterCategoryChange,
            onRemove: handleRemoveFilter,
          }}
          bulkActions={{
            selectedCount: selectedRows.length,
            onReject: () => handleBulkAction(BulkAction.InterviewReject),
            onOffer: () => handleBulkAction(BulkAction.Offer),
          }}
        />

        <DashboardTable
          data={rows}
          columns={columns}
          getRowId={(row) => row.applicantRecordId}
          rowSelection={rowSelection}
          onRowSelectionChange={setRowSelection}
          onRowClick={(row) => setActiveId(row.applicantRecordId)}
          isLoading={isLoading}
          sorting={sorting}
          onSortingChange={handleSortingChange}
          emptyMessage={
            hasActiveFilters
              ? "No applicants match your search or filters."
              : "No interviewed applicants found."
          }
          pagination={{
            pageNumber,
            resultsPerPage,
            canGoNext: rows.length === resultsPerPage,
            onPageChange: handlePageChange,
            onResultsPerPageChange: handleResultsPerPageChange,
          }}
        />
      </main>

      <InterviewDashboardSidePanel
        row={activeRow}
        onClose={() => setActiveId(undefined)}
        navigation={
          activeIndex >= 0
            ? {
                current: activeIndex + 1,
                canPrev: activeIndex > 0,
                canNext: activeIndex < rows.length - 1,
                total: rows.length,
                onPrev: () =>
                  setActiveId(rows[activeIndex - 1]?.applicantRecordId),
                onNext: () =>
                  setActiveId(rows[activeIndex + 1]?.applicantRecordId),
              }
            : undefined
        }
      />

      {conflictInfoText != null ? (
        <InterviewConflictInfoDialogue
          open
          text={conflictInfoText}
          onClose={() => setConflictInfoText(null)}
        />
      ) : null}

      {interviewerReassignmentTarget ? (
        <ReassignInterviewerDialogue
          open={!!interviewerReassignmentTarget}
          applicantRecordId={interviewerReassignmentTarget.applicantRecordId}
          position={interviewerReassignmentTarget.position}
          currentInterviewerId={interviewerReassignmentTarget.interviewerId}
          currentInterviewerName={interviewerReassignmentTarget.interviewerName}
          assignedInterviewerIds={
            interviewerReassignmentTarget.assignedInterviewerIds
          }
          acknowledgesNoResponse={
            interviewerReassignmentTarget.acknowledgesNoResponse
          }
          onClose={() => setInterviewerReassignmentTarget(null)}
          onUpdated={() => {
            setInterviewerReassignmentTarget(null);
            refreshDashboard();
          }}
        />
      ) : null}

      {bulkActionDialogue ? (
        <BulkStatusConfirmationDialogue {...bulkActionDialogue} />
      ) : null}
      <Toast {...bulkActionToast} onClose={dismissBulkActionToast} />
    </div>
  );
};

// Keyed on the department so switching departments starts from a clean slate;
// a Role filter carried over from another department would match nothing.
const InterviewDashboardPage: NextPageWithLayout = () => {
  const { department, isReady } = useDashboardDepartment(
    DASHBOARD_ENUM.INTERVIEW
  );
  if (!isReady) return null;
  return <InterviewDashboard key={department ?? ""} department={department} />;
};

InterviewDashboardPage.getLayout = getAdminLayout;

export default InterviewDashboardPage;
