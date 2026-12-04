import { ReactElement, ReactNode } from "react";
import { Navbar } from "@/components/common/Navbar";
import { ProtectedRoute } from "@/components/contexts/ProtectedRoute";
import { Role } from "@/graphql/typeUtils";

const RoleLayout = ({
  role,
  children,
}: {
  role: Role;
  children: ReactNode;
}) => (
  <ProtectedRoute allowedRoles={[role]}>
    <div className="flex h-screen flex-col bg-white">
      <Navbar />
      <div className="flex min-h-0 flex-1 flex-col overflow-auto">
        {children}
      </div>
    </div>
  </ProtectedRoute>
);

export const AdminLayout = ({ children }: { children: ReactNode }) => (
  <RoleLayout role={Role.Admin}>{children}</RoleLayout>
);

export const getAdminLayout = (page: ReactElement) => (
  <AdminLayout>{page}</AdminLayout>
);

export const SuperAdminLayout = ({ children }: { children: ReactNode }) => (
  <RoleLayout role={Role.SuperAdmin}>{children}</RoleLayout>
);

export const getSuperAdminLayout = (page: ReactElement) => (
  <SuperAdminLayout>{page}</SuperAdminLayout>
);
