import { useId, useState } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { StyledMenu } from "@/components/common/StyledMenu";
import { StyledMenuItem } from "@/components/common/StyledMenuItem";

type Props = {
  terms: readonly string[];
  value?: string;
  onChange: (term: string) => void;
};

export const TermSelector = ({ terms, value, onChange }: Props) => {
  const id = useId();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement>();
  const open = Boolean(anchorEl);
  const closeMenu = () => setAnchorEl(undefined);

  return (
    <div className="flex flex-col gap-1.5">
      <span id={`${id}-label`} className="font-source text-sm font-semibold">
        Term
      </span>
      <button
        id={`${id}-button`}
        type="button"
        aria-labelledby={`${id}-label ${id}-button`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? `${id}-menu` : undefined}
        disabled={terms.length === 0}
        onClick={(event) => setAnchorEl(event.currentTarget)}
        className="flex h-11 w-[220px] max-w-full items-center justify-between gap-2 rounded border border-neutral-200 bg-white px-3 font-source text-base text-neutral-800 hover:border-blue disabled:cursor-not-allowed disabled:opacity-50"
      >
        {value ?? "No terms"}
        <KeyboardArrowDownIcon />
      </button>
      <StyledMenu
        id={`${id}-menu`}
        anchorEl={anchorEl}
        open={open}
        onClose={closeMenu}
        PaperProps={{ sx: { width: 220 } }}
      >
        {terms.map((term) => (
          <StyledMenuItem
            key={term}
            selected={term === value}
            onClick={() => {
              onChange(term);
              closeMenu();
            }}
          >
            {term}
          </StyledMenuItem>
        ))}
      </StyledMenu>
    </div>
  );
};
