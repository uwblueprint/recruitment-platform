import { useId, useState } from "react";
import Link from "next/link";
import { StyledMenu } from "@/components/common/StyledMenu";
import { StyledMenuItem } from "@/components/common/StyledMenuItem";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import useDepartments from "@/APIClients/queries/useDepartments";


export const DASHBOARD_ENUM = {
  REVIEW: "review",
  INTERVIEW: "interview",
} as const;

export type Dashboard = (typeof DASHBOARD_ENUM)[keyof typeof DASHBOARD_ENUM];

const DASHBOARDS = {
  [DASHBOARD_ENUM.REVIEW]: { label: "Review Dashboard" },
  [DASHBOARD_ENUM.INTERVIEW]: { label: "Interview Dashboard" },
} as const;

export const getDashboardHref = (dashboard: Dashboard, department?: string) =>
  department ? `/admin/${department}/${dashboard}` : `/admin/${dashboard}`;

interface DashboardSwitcherProps {
  currentDashboard: Dashboard;
  department?: string;
}

export const DashboardSwitcher = ({
  currentDashboard,
  department,
}: DashboardSwitcherProps) => {
  const id = useId();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const open = Boolean(anchorEl);
  const closeMenu = () => setAnchorEl(null);
  const { data: departments } = useDepartments();
  const departmentName = departments?.find(
    ({ slug }) => slug === department,
  )?.name;
  // Prefix the department (e.g. "Engineering Review Dashboard"); the all-roles
  // view keeps the generic label.
  const getLabel = (dashboard: Dashboard) =>
    departmentName
      ? `${departmentName} ${DASHBOARDS[dashboard].label}`
      : DASHBOARDS[dashboard].label;

  return (
    <div className="flex shrink-0 items-center gap-4">
      <h1 className="font-poppins text-[28px] font-semibold leading-[140%] text-blue">
        {getLabel(currentDashboard)}
      </h1>
      <button
        id={`${id}-button`}
        type="button"
        aria-label="Switch dashboard"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? `${id}-menu` : undefined}
        onClick={(event) => setAnchorEl(event.currentTarget)}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-blue hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
      >
        <KeyboardArrowDownIcon sx={{ fontSize: 32 }} />
      </button>
      <StyledMenu
        id={`${id}-menu`}
        anchorEl={anchorEl}
        open={open}
        onClose={closeMenu}
      >
        {Object.keys(DASHBOARDS).map((key) => (
          <StyledMenuItem
            key={key}
            component={Link}
            href={getDashboardHref(key as Dashboard, department)}
            selected={key === currentDashboard}
            aria-current={key === currentDashboard ? "page" : undefined}
            onClick={closeMenu}
          >
            {getLabel(key as Dashboard)}
          </StyledMenuItem>
        ))}
      </StyledMenu>
    </div>
  );
};
