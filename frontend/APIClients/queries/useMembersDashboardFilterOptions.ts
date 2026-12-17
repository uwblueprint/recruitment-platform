import { useQuery } from "@apollo/client/react";
import {
  MembersDashboardFilterOptionsDocument,
  type MembersDashboardFilterOptionsQuery,
} from "@/graphql/typeUtils";

export default function useMembersDashboardFilterOptions() {
  const { data, loading, error, refetch } =
    useQuery<MembersDashboardFilterOptionsQuery>(
      MembersDashboardFilterOptionsDocument,
      {
        fetchPolicy: "network-only",
        context: { refreshAuth: true },
      },
    );
  const result = data?.membersDashboardFilterOptions;
  const queryError =
    error ??
    (!loading && !result
      ? new Error("No membersDashboardFilterOptions data returned")
      : undefined);
  return {
    data: queryError ? undefined : result,
    loading,
    error: queryError,
    refetch,
  };
}
