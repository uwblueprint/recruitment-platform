import { useState } from "react";
import { getAdminLayout } from "@/components/layouts/AdminLayout";
import { NextPageWithLayout } from "../../_app.page";
import { Tab, Tabs } from "@/components/dashboard/common/Tabs";
import useArchiveProject from "@/APIClients/mutations/useArchiveProject";
import useCreateProject from "@/APIClients/mutations/useCreateProject";
import useMembersDashboardCount from "@/APIClients/queries/useMembersDashboardCount";
import useTeamsDashboard from "@/APIClients/queries/useTeamsDashboard";
import { Toast } from "@/components/common/Toast";
import { CreateProjectDialogue } from "./_components/dialogues/CreateProjectDialogue";
import { TeamsDashboard } from "./_components/TeamsDashboard";
import { MembersDashboard } from "./_components/MembersDashboard";

enum ManagementView {
  MEMBERS = "Members",
  ACTIVE_TEAMS = "Active Teams",
  ARCHIVED_TEAMS = "Archived Teams",
}

const ManagementPage: NextPageWithLayout = () => {
  const { count: memberCount, error: countsError } = useMembersDashboardCount();
  const { count: activeTeamCount } = useTeamsDashboard("Active");
  const { count: archivedTeamCount } = useTeamsDashboard("Archived");
  const { archiveProject, error: archiveError } = useArchiveProject();
  const {
    createProject,
    loading: createLoading,
    error: createError,
    reset: resetCreateProject,
  } = useCreateProject();
  const [createProjectOpen, setCreateProjectOpen] = useState(false);
  const [createdProjectName, setCreatedProjectName] = useState<string | null>(
    null
  );
  const [successToastOpen, setSuccessToastOpen] = useState(false);
  const [activeView, setActiveView] = useState<ManagementView>(
    ManagementView.MEMBERS
  );

  const handleViewChange = (view: string) => {
    const managementView = Object.values(ManagementView).find(
      (value) => value === view
    );
    if (managementView) {
      setActiveView(managementView);
    }
  };

  const tabs: Tab[] = [
    {
      view: ManagementView.MEMBERS,
      label: "All Members",
      count: countsError ? undefined : memberCount,
      unit: { singular: "Member", plural: "Members" },
    },
    {
      view: ManagementView.ACTIVE_TEAMS,
      label: "Active Teams",
      count: activeTeamCount,
      unit: { singular: "Team", plural: "Teams" },
    },
    {
      view: ManagementView.ARCHIVED_TEAMS,
      label: "Archived Teams",
      count: archivedTeamCount,
      unit: { singular: "Team", plural: "Teams" },
    },
  ];
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <main className="flex min-h-0 flex-1 flex-col gap-5 overflow-hidden px-6 py-5">
        <h1 className="font-poppins text-[28px] font-semibold leading-[140%] text-blue">
          User Management
        </h1>
        {countsError ? (
          <p role="alert" className="text-sm text-alert-errorText">
            Failed to load member count.
          </p>
        ) : null}
        {archiveError ? (
          <p role="alert" className="text-sm text-alert-errorText">
            Failed to archive team.
          </p>
        ) : null}
        {createError ? (
          <p role="alert" className="text-sm text-alert-errorText">
            Failed to create project.
          </p>
        ) : null}
        <Tabs
          activeView={activeView}
          onViewChange={handleViewChange}
          tabs={tabs}
        />
        {activeView === ManagementView.MEMBERS && <MembersDashboard />}
        {activeView === ManagementView.ACTIVE_TEAMS && (
          <TeamsDashboard
            key="active"
            status="Active"
            onNewProject={() => {
              resetCreateProject();
              setCreateProjectOpen(true);
            }}
            onArchiveTeam={(team) => {
              void archiveProject(team.id);
            }}
          />
        )}
        {activeView === ManagementView.ARCHIVED_TEAMS && (
          <TeamsDashboard key="archived" status="Archived" />
        )}
      </main>
      <CreateProjectDialogue
        open={createProjectOpen}
        loading={createLoading}
        error={createError}
        onClose={() => {
          resetCreateProject();
          setCreateProjectOpen(false);
        }}
        onConfirm={async (projectName) => {
          const created = await createProject(projectName);
          if (created) {
            setCreateProjectOpen(false);
            setCreatedProjectName(projectName);
            setSuccessToastOpen(true);
          }
          return created;
        }}
      />
      <Toast
        open={successToastOpen}
        title="Success"
        description={`Project ${createdProjectName ?? ""} has been added`}
        onClose={() => setSuccessToastOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        className="w-[330px] min-w-[330px]"
      />
    </div>
  );
};

ManagementPage.getLayout = getAdminLayout;

export default ManagementPage;
