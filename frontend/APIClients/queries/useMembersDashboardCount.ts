import { useQuery } from "@apollo/client/react";
import {
  MembersDashboardCountDocument,
  type MembersDashboardFilters,
} from "@/graphql/typeUtils";

/** Omit filters for the total member count (e.g. the "All Members" tab). */
export default function useMembersDashboardCount(
  filters?: MembersDashboardFilters,
) {
  const { data, loading, error, refetch } = useQuery(
    MembersDashboardCountDocument,
    {
      variables: { filters },
      fetchPolicy: "network-only",
      context: { refreshAuth: true },
    },
  );
  return { count: data?.membersDashboardCount, loading, error, refetch };
}
