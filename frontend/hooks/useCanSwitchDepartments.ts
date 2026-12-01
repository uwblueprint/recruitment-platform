import { useAuthenticatedUser } from "@/components/contexts/AuthUserContext";
import { Role } from "@/graphql/typeUtils";

/**
 * Only superadmins switch between departments; regular admins are scoped to
 * their own positions by the backend and only ever use /admin/review.
 */
const useCanSwitchDepartments = () =>
  useAuthenticatedUser()?.role === Role.SuperAdmin;

export default useCanSwitchDepartments;
