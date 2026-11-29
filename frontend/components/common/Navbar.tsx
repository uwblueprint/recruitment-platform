import { ButtonHTMLAttributes, ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { NavbarPopover } from "@/components/common/NavbarPopover";
import { NavbarPopoverItem } from "@/components/common/NavbarPopoverItem";
import { BlueprintWordmark } from "@/components/common/BlueprintWordmark";
import { useRouter } from "next/router";
import useLogout from "@/APIClients/mutations/useLogout";
import { useAuthUserContext, useAuthenticatedUser } from "@/components/contexts/AuthUserContext";
import { UserIcon } from "@/components/icons/user.icon";
import { LogoutIcon } from "@/components/icons/logout.icon";
import { ArrowDownIcon } from "@/components/icons/arrow-down.icon";
import useDepartments from "@/APIClients/queries/useDepartments";
import useCanSwitchDepartments from "@/hooks/useCanSwitchDepartments";
import {
  DASHBOARD_ENUM,
  getDashboardHref,
} from "@/components/dashboard/common/DashboardSwitcher";

interface NavbarButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

const NAV_LINK_CLASS =
  "whitespace-nowrap font-poppins text-base font-medium leading-6 text-neutral-800 hover:text-blue-500";

const NavbarButton = ({ children, ...props }: NavbarButtonProps) => (
  <button
    {...props}
    type="button"
    className="flex items-center gap-2 whitespace-nowrap font-poppins text-base font-medium leading-6 text-neutral-800 hover:text-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
  >
    {children}
  </button>
);

interface RecruitmentMenuProps {
  anchorEl: HTMLButtonElement | null;
  onOpen: (anchorEl: HTMLButtonElement) => void;
  onClose: () => void;
}

/** Superadmins' department switcher; links keep them on the current dashboard. */
const RecruitmentMenu = ({ anchorEl, onOpen, onClose }: RecruitmentMenuProps) => {
  const router = useRouter();
  const { data: departments } = useDepartments();
  const currentDashboard = router.pathname.endsWith(`/${DASHBOARD_ENUM.INTERVIEW}`)
    ? DASHBOARD_ENUM.INTERVIEW
    : DASHBOARD_ENUM.REVIEW;
  const selectedDepartment =
    typeof router.query.department === "string"
      ? router.query.department
      : undefined;
  const isAllRolesSelected = router.pathname === getDashboardHref(currentDashboard);

  return (
    <div className="relative">
      <NavbarButton
        aria-expanded={Boolean(anchorEl)}
        aria-controls={anchorEl ? "recruitment-popover" : undefined}
        onClick={(event) => onOpen(event.currentTarget)}
      >
        Recruitment
        <ArrowDownIcon className="h-2 w-3" />
      </NavbarButton>

      <NavbarPopover
        id="recruitment-popover"
        anchorEl={anchorEl}
        onClose={onClose}
      >
        <div className="py-1.5">
          <NavbarPopoverItem
            href={getDashboardHref(currentDashboard)}
            isSelected={isAllRolesSelected}
            onClick={onClose}
          >
            All roles
          </NavbarPopoverItem>
          {departments?.map(({ slug, name }) => (
            <NavbarPopoverItem
              key={slug}
              href={getDashboardHref(currentDashboard, slug)}
              isSelected={selectedDepartment === slug}
              onClick={onClose}
            >
              {name}
            </NavbarPopoverItem>
          ))}
        </div>
      </NavbarPopover>
    </div>
  );
};

export const Navbar = () => {
  const [recruitmentAnchor, setRecruitmentAnchor] = useState<HTMLButtonElement | null>(null);
  const [profileAnchor, setProfileAnchor] = useState<HTMLButtonElement | null>(null);
  const closeMenus = () => {
    setRecruitmentAnchor(null);
    setProfileAnchor(null);
  };
  const { logout } = useAuthUserContext();
  const { mutate: logoutMutation } = useLogout();
  const authenticatedUser = useAuthenticatedUser();
  const userName = authenticatedUser
    ? `${authenticatedUser.firstName} ${authenticatedUser.lastName.charAt(0)}`
    : "User";
  const router = useRouter();
  const canSwitchDepartments = useCanSwitchDepartments();

  useEffect(() => {
    const handleRouteChange = () => {
      setRecruitmentAnchor(null);
      setProfileAnchor(null);
    };
    router.events.on("routeChangeStart", handleRouteChange);
    return () => router.events.off("routeChangeStart", handleRouteChange);
  }, [router.events]);

  const handleLogout = async () => {
    closeMenus();
    try {
      if (authenticatedUser?.id) {
        await logoutMutation({
          variables: { userId: authenticatedUser.id }
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      logout();
      router.push("/login");
    }
  };

  return (
    <nav aria-label="Admin navigation" className="sticky top-0 z-50 flex h-[72px] w-full shrink-0 items-center justify-between gap-6 bg-blue-50 px-6">
      
      <div className="flex items-center gap-6">
        <Link href="/admin/review" className="mr-10 shrink-0" aria-label="Blueprint admin home">
          <BlueprintWordmark />
        </Link>

        {canSwitchDepartments ? (
          <RecruitmentMenu
            anchorEl={recruitmentAnchor}
            onOpen={setRecruitmentAnchor}
            onClose={closeMenus}
          />
        ) : (
          <Link href={getDashboardHref(DASHBOARD_ENUM.REVIEW)} className={NAV_LINK_CLASS}>
            Recruitment
          </Link>
        )}

        <Link href="/admin/management" className={NAV_LINK_CLASS}>
          Management
        </Link>

        <Link href="/admin/interview-invites" className={NAV_LINK_CLASS}>
          Interview invite
        </Link>
      </div>

      <div className="relative">
        <NavbarButton
          aria-expanded={Boolean(profileAnchor)}
          aria-controls={profileAnchor ? "profile-popover" : undefined}
          onClick={(event) => setProfileAnchor(event.currentTarget)}
        >
          <UserIcon className="mr-1 h-6 w-6" />
          <span>{userName}</span>
          <ArrowDownIcon className="h-2 w-3" />
        </NavbarButton>

        <NavbarPopover
          id="profile-popover"
          anchorEl={profileAnchor}
          onClose={closeMenus}
          align="right"
        >
          <div className="py-1.5">
            <NavbarPopoverItem onClick={closeMenus}>
              My Profile
            </NavbarPopoverItem>
            <NavbarPopoverItem href="/home" onClick={closeMenus}>
              Switch to Review
            </NavbarPopoverItem>
            <NavbarPopoverItem onClick={handleLogout}>
              <LogoutIcon className="w-4 h-4" />
              Logout
            </NavbarPopoverItem>
          </div>
        </NavbarPopover>
      </div>
    </nav>
  );
};
