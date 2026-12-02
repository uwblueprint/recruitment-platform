import { useCallback, useMemo, useState } from "react";
import { DashboardTable } from "@/components/dashboard/table";
import { MembersDashboardSidePanel } from "./side-panel/MembersDashboardSidePanel";
import type { Member } from "@/types/membersDashboard";
import type { RowSelectionState } from "@tanstack/react-table";
import type { SelectedFilters } from "@/components/dashboard/filters";
import type { MembersDashboardFilters } from "@/types/membersDashboard";
import { createMembersDashboardColumns } from "./columns";
import usePositions from "@/APIClients/queries/usePositions";
import useProjects from "@/APIClients/queries/useProjects";
import { MEMBER_STATUS_OPTIONS } from "./constants";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import { ManagementDashboardToolbar } from "./ManagementDashboardToolbar";
import { Button } from "@/components/common/Button";
import PersonAddAltOutlined from "@mui/icons-material/PersonAddAltOutlined";
import useMembersDashboard from "./hooks/useMembersDashboard";
import type { MemberActionCallbacks } from "./columns/MemberActionsCell";
import useDeleteUser from "@/APIClients/mutations/useDeleteUser";
import { DeleteMemberDialogue } from "./dialogues/DeleteMemberDialogue";

const DEFAULT_RESULTS_PER_PAGE = 25;
const SEARCH_DEBOUNCE_MS = 500;

export const MembersDashboard = () => {
  const [selectedMemberId, setSelectedMemberId] = useState<string>();
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [memberToDelete, setMemberToDelete] = useState<Member | null>(null);
  const {
    mutate: deleteUser,
    loading: isDeleting,
    error: deleteError,
    reset: resetDelete,
  } = useDeleteUser();

  const handleDelete = useCallback((member: Member) => {
    setMemberToDelete(member);
  }, []);

  const handleConfirmDelete = async () => {
    if (!memberToDelete) return;
    try {
      await deleteUser({ variables: { id: memberToDelete.id } });
    } catch {
      return;
    }
    if (selectedMemberId === memberToDelete.id) setSelectedMemberId(undefined);
    setRowSelection({});
    setMemberToDelete(null);
  };

  const handleCloseDeleteDialogue = () => {
    if (isDeleting) return;
    setMemberToDelete(null);
    resetDelete();
  };

  const columns = useMemo(
    () => createMembersDashboardColumns({ onDelete: handleDelete }),
    [handleDelete],
  );
  const [pageNumber, setPageNumber] = useState(1);
  const [resultsPerPage, setResultsPerPage] = useState(
    DEFAULT_RESULTS_PER_PAGE,
  );
  const [search, setSearch] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>({});
  const debouncedSearch = useDebouncedValue(search, SEARCH_DEBOUNCE_MS);
  const { data: positions, error: positionsError } = usePositions({
    isArchived: false,
  });
  const { data: projects, error: projectsError } = useProjects({
    isArchived: false,
  });
  const filterCategories = useMemo(
    () => [
      {
        key: "role",
        label: "Role",
        error: positionsError ? "Failed to load role filters." : undefined,
        options: (positions ?? []).map(({ title }) => ({
          value: title,
          label: title,
        })),
      },
      {
        key: "team",
        label: "Team",
        error: projectsError ? "Failed to load team filters." : undefined,
        options: (projects ?? []).map(({ projectName }) => ({
          value: projectName,
          label: projectName,
        })),
      },
      { key: "status", label: "Status", options: MEMBER_STATUS_OPTIONS },
    ],
    [positions, projects, positionsError, projectsError],
  );
  const backendFilters = useMemo(
    (): MembersDashboardFilters => ({
      search: debouncedSearch.trim() ? debouncedSearch : undefined,
      roles: selectedFilters.role?.length ? selectedFilters.role : undefined,
      teams: selectedFilters.team?.length ? selectedFilters.team : undefined,
      statuses: selectedFilters.status?.length
        ? selectedFilters.status
        : undefined,
    }),
    [debouncedSearch, selectedFilters],
  );
  const { rows, isLoading, error, refetch } = useMembersDashboard(
    pageNumber,
    resultsPerPage,
    backendFilters,
  );

  const handleResultsPerPageChange = (value: number) => {
    setResultsPerPage(value);
    setPageNumber(1);
    setRowSelection({});
  };
  const handlePageChange = (value: number) => {
    setPageNumber(value);
    setRowSelection({});
  };
  const handleFilterCategoryChange = (
    categoryKey: string,
    values: string[],
  ) => {
    setSelectedFilters((previous) => ({ ...previous, [categoryKey]: values }));
    setPageNumber(1);
    setRowSelection({});
  };
  const handleRemoveFilter = (categoryKey: string, value: string) => {
    setSelectedFilters((previous) => ({
      ...previous,
      [categoryKey]: (previous[categoryKey] ?? []).filter(
        (item) => item !== value,
      ),
    }));
    setPageNumber(1);
    setRowSelection({});
  };
  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPageNumber(1);
    setRowSelection({});
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-5">
      <ManagementDashboardToolbar
        action={
          <Button
            type="button"
            size="sm"
            variant="secondary"
            className="flex items-center gap-2 !px-5"
          >
            <PersonAddAltOutlined fontSize="small" />
            Add new member
          </Button>
        }
        search={{
          value: search,
          onChange: handleSearchChange,
          placeholder: "Search members",
        }}
        filters={{
          categories: filterCategories,
          selected: selectedFilters,
          onChange: handleFilterCategoryChange,
          onRemove: handleRemoveFilter,
        }}
      />
      {error ? (
        <div
          role="alert"
          className="rounded border border-alert-errorBorder bg-red-50 px-4 py-3 text-sm text-alert-errorText"
        >
          Failed to load members.
          <button type="button" onClick={refetch} className="ml-3 underline">
            Retry
          </button>
        </div>
      ) : null}
      <div className="min-h-0 flex-1">
        <DashboardTable
          data={rows}
          columns={columns}
          columnWidths={{
            status: 160,
            actions: 72,
          }}
          getRowId={(row) => row.id}
          rowSelection={rowSelection}
          onRowSelectionChange={setRowSelection}
          onRowClick={(member) => setSelectedMemberId(member.id)}
          isLoading={isLoading}
          emptyMessage="No members found."
          pagination={{
            pageNumber,
            resultsPerPage,
            canGoNext: !isLoading && !error && rows.length === resultsPerPage,
            onPageChange: handlePageChange,
            onResultsPerPageChange: handleResultsPerPageChange,
          }}
        />
      </div>
      <MembersDashboardSidePanel
        memberId={selectedMemberId}
        onClose={() => setSelectedMemberId(undefined)}
        onDelete={handleDelete}
      />
      <DeleteMemberDialogue
        open={memberToDelete !== null}
        isSubmitting={isDeleting}
        errorText={
          deleteError ? "Failed to delete member. Please try again." : undefined
        }
        onClose={handleCloseDeleteDialogue}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
