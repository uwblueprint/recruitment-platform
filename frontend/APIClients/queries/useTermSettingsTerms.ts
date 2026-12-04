import { useQuery } from "@apollo/client/react";
import {
  TermSettingsTermsDocument,
  type TermSettingsTermsQuery,
} from "@/graphql/typeUtils";

export default function useTermSettingsTerms() {
  const { data, loading, error, refetch } = useQuery<TermSettingsTermsQuery>(
    TermSettingsTermsDocument,
    { fetchPolicy: "network-only", context: { refreshAuth: true } }
  );
  return { data: data?.termSettingsTerms, loading, error, refetch };
}
