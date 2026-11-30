import { ErrorFilledIcon } from "@/components/icons/error-filled.icon";
import BookmarkOutlined from "@mui/icons-material/BookmarkOutlined";
import Tooltip from "@mui/material/Tooltip";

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
  const content = (
    <>
      {hasConflict && (
        <ErrorFilledIcon
          className="h-[15px] w-[15px] shrink-0"
          label="Applicant has not responded"
        />
      )}
      <span className="border-b border-current">{applicantName}</span>
    </>
  );

  const name = onClick ? (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      className={`inline-flex items-center gap-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/30 ${hasConflict ? "text-error hover:text-red-900" : "hover:text-blue"}`}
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
      {hasRoleConflict && (
        <Tooltip title={ROLE_CONFLICT_MESSAGE} arrow>
          <button
            type="button"
            aria-label={ROLE_CONFLICT_MESSAGE}
            onClick={(event) => event.stopPropagation()}
            className="mr-2 inline-flex shrink-0 text-error focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/30"
          >
            <ErrorFilledIcon
              className="h-[15px] w-[15px]"
              label="Applicant has a role conflict"
            />
          </button>
        </Tooltip>
      )}
      {name}
    </span>
  );
};
