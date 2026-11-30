import { ErrorFilledIcon } from "@/components/icons/error-filled.icon";
import BookmarkOutlined from "@mui/icons-material/BookmarkOutlined";
import { useState } from "react";
import { ConflictInfoDialogue } from "@/components/dashboard/common/ConflictInfoDialogue";

const ROLE_CONFLICT_MESSAGE =
  "This applicant is interviewing for multiple roles. Reject one role before offering another.";

type ApplicationCellProps = {
  applicantName: string;
  isBookmarked: boolean;
  hasConflict?: boolean;
  hasRoleConflict?: boolean;
  onClick?: () => void;
};

export const ApplicationCell = ({
  applicantName,
  isBookmarked,
  hasConflict = false,
  hasRoleConflict = false,
  onClick,
}: ApplicationCellProps) => {
  const [showRoleConflict, setShowRoleConflict] = useState(false);
  const hasAnyConflict = hasConflict || hasRoleConflict;
  const handleClick = hasRoleConflict
    ? () => setShowRoleConflict(true)
    : onClick;

  const content = (
    <>
      {hasAnyConflict && (
        <ErrorFilledIcon
          className="h-[15px] w-[15px] shrink-0"
          label={hasRoleConflict ? "Applicant has a role conflict" : "Applicant has not responded"}
        />
      )}
      <span className="border-b border-current">{applicantName}</span>
    </>
  );

  const name = handleClick ? (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        handleClick();
      }}
      className={`inline-flex items-center gap-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/30 ${hasAnyConflict ? "text-error hover:text-red-900" : "hover:text-blue"}`}
    >
      {content}
    </button>
  ) : (
    <span className="inline-flex items-center gap-2">{content}</span>
  );

  return (
    <span className="inline-flex items-center gap-[0.75] whitespace-nowrap text-neutral-800">
      {isBookmarked && (
        <BookmarkOutlined sx={{ fontSize: 19 }} className="text-yellow-500" />
      )}
      {name}
      {showRoleConflict && (
        <ConflictInfoDialogue
          open
          text={
            hasConflict
              ? `${ROLE_CONFLICT_MESSAGE} Additionally, ${applicantName} has not responded to interview invite.`
              : ROLE_CONFLICT_MESSAGE
          }
          onClose={() => setShowRoleConflict(false)}
        />
      )}
    </span>
  );
};
