import { DialogActions } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import { ReactNode } from "react";

export type DialogueProps = {
  open: boolean;
  onClose: () => void;
  header: string;
  text: string;
  errorText?: string;
  children?: ReactNode;
  width?: string;
  className?: string;
  actionsClassName?: string;
  headerClassName?: string;
};

export const Dialogue = ({
  open,
  header,
  text,
  errorText,
  children,
  width = "310px",
  className = "",
  actionsClassName = "",
  headerClassName = "text-center font-poppins text-[20px] font-medium leading-[1.4] text-blue",
}: DialogueProps) => {
  return (
    <Dialog
      open={open}
      PaperProps={{
        sx: {
          borderRadius: 2,
          overflow: "hidden",
          boxShadow: "none",
          opacity: 1,
          width: width,
        },
      }}
    >
      <div
        className={`flex w-full flex-col items-center justify-center bg-white p-6 ${className}`}
      >
        <div className="flex flex-col items-center justify-center gap-2">
          <h2 className={headerClassName}>{header}</h2>
          <div className="text-center font-source text-[14px] font-normal leading-[140%]">
            <div className="text-neutral-800"> {text} </div>
            {errorText && <div className="text-red-500">{errorText}</div>}
          </div>
        </div>

        <DialogActions
          className={`mt-9 h-[36px] w-full !p-0 ${actionsClassName}`}
        >
          {children}
        </DialogActions>
      </div>
    </Dialog>
  );
};
