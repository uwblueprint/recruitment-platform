import { useCallback } from "react";
import { useMutation } from "@apollo/client/react";
import {
  CreateProjectDocument,
  ProjectsDocument,
  TeamsDashboardDocument,
  type CreateProjectMutation,
  type CreateProjectMutationVariables,
} from "@/graphql/typeUtils";

export default function useCreateProject() {
  const [mutate, { loading, error, reset }] = useMutation<
    CreateProjectMutation,
    CreateProjectMutationVariables
  >(CreateProjectDocument, {
    context: { refreshAuth: true },
    refetchQueries: [TeamsDashboardDocument, ProjectsDocument],
    onError: () => {},
  });

  const createProject = useCallback(
    async (projectName: string) => {
      try {
        const result = await mutate({ variables: { projectName } });
        return Boolean(result.data?.createProject);
      } catch {
        // The mutation error is exposed through the hook's error state.
        return false;
      }
    },
    [mutate],
  );

  return { createProject, loading, error, reset };
}
