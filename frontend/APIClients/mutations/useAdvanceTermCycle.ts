import { useMutation } from "@apollo/client/react";
import {
  AdvanceTermCycleDocument,
  type AdvanceTermCycleMutation,
  type AdvanceTermCycleMutationVariables,
} from "@/graphql/typeUtils";

export default function useAdvanceTermCycle() {
  const [mutate, { loading }] = useMutation<
    AdvanceTermCycleMutation,
    AdvanceTermCycleMutationVariables
  >(AdvanceTermCycleDocument, { context: { refreshAuth: true } });
  return {
    advanceTermCycle: (input: AdvanceTermCycleMutationVariables["input"]) =>
      mutate({ variables: { input } }),
    loading,
  };
}
