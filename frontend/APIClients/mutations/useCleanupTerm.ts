import { useMutation } from "@apollo/client/react";
import {
  CleanupTermDocument,
  type CleanupTermMutation,
  type CleanupTermMutationVariables,
} from "@/graphql/typeUtils";

export default function useCleanupTerm() {
  const [mutate, { loading }] = useMutation<
    CleanupTermMutation,
    CleanupTermMutationVariables
  >(CleanupTermDocument, { context: { refreshAuth: true } });
  return {
    cleanupTerm: (term: string, confirmation: string) =>
      mutate({ variables: { term, confirmation } }),
    loading,
  };
}
