import { useCallback } from "react";
import { useMutation } from "@apollo/client/react";
import {
  ArchiveProjectDocument,
  TeamsDashboardDocument,
  type ArchiveProjectMutation,
  type ArchiveProjectMutationVariables,
} from "@/graphql/typeUtils";

export default function useArchiveProject() {
  const [mutate, { loading, error }] = useMutation<
    ArchiveProjectMutation,
    ArchiveProjectMutationVariables
  >(ArchiveProjectDocument, {
    context: { refreshAuth: true },
    refetchQueries: [TeamsDashboardDocument],
    onError: () => {},
  });

  const archiveProject = useCallback(
    async (id: string) => {
      try {
        await mutate({ variables: { id } });
      } catch {
        // The mutation error is exposed through the hook's error state.
      }
    },
    [mutate],
  );

  return { archiveProject, loading, error };
}
