import { useQuery } from "@apollo/client/react";
import {
  TermCyclesDocument,
  type TermCyclesQuery,
  type TermCyclesQueryVariables,
} from "@/graphql/typeUtils";

export default function useTermCycles(term: string | undefined) {
  const { data, loading, error, refetch } = useQuery<
    TermCyclesQuery,
    TermCyclesQueryVariables
  >(TermCyclesDocument, {
    variables: { term: term ?? "" },
    skip: !term,
    fetchPolicy: "network-only",
    context: { refreshAuth: true },
  });
  return { data: data?.termCycles, loading, error, refetch };
}
