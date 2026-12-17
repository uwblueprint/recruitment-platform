import { useMemo } from "react";
import { useQuery } from "@apollo/client/react";
import {
  MembersDashboardDocument,
  type MembersDashboardResult,
} from "@/graphql/typeUtils";
import type {
  Member,
  MembersDashboardVariables,
} from "@/types/membersDashboard";
import formatJoinedTerm from "@/utils/formatJoinedTerm";

export const toMember = (row: MembersDashboardResult): Member => ({
  id: row.id,
  name: `${row.firstName} ${row.lastName}`,
  role: row.role ?? "—",
  team: row.team ?? "Unassigned",
  joined: row.joined ? formatJoinedTerm(row.joined) : "—",
  status: row.isArchived ? "Not Active" : "Active",
});

export default function useMembersDashboard({
  pageNumber,
  resultsPerPage,
  filters,
}: MembersDashboardVariables) {
  const { data, previousData, loading, error, refetch } = useQuery(
    MembersDashboardDocument,
    {
      variables: { pageNumber, resultsPerPage, filters },
      fetchPolicy: "network-only",
      context: { refreshAuth: true },
    },
  );
  const rows = useMemo(() => data?.membersDashboard.map(toMember), [data]);
  const previousRows = useMemo(
    () => previousData?.membersDashboard.map(toMember),
    [previousData],
  );
  const queryError =
    error ??
    (!loading && !rows
      ? new Error("No membersDashboard data returned")
      : undefined);

  return {
    data: queryError ? undefined : rows,
    previousData: previousRows,
    loading,
    error: queryError,
    refetch,
  };
}
