import { useMutation } from "@apollo/client/react";
import {
  DeleteUserByIdMutation,
  DeleteUserByIdMutationVariables,
} from "@/graphql/typeUtils";
import {
  DeleteUserByIdDocument,
  MembersDashboardCountDocument,
  MembersDashboardDocument,
} from "@/graphql/__generated__/graphql";

export default function useDeleteUser() {
  const [mutate, { data, loading, error, reset }] = useMutation<
    DeleteUserByIdMutation,
    DeleteUserByIdMutationVariables
  >(DeleteUserByIdDocument, {
    context: { refreshAuth: true },
    refetchQueries: [MembersDashboardDocument, MembersDashboardCountDocument],
  });

  return {
    mutate,
    data: data?.deleteUserById,
    loading,
    error,
    reset,
  };
}
