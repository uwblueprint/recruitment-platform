import ErrorOutline from "@mui/icons-material/ErrorOutline";
import CheckCircleOutline from "@mui/icons-material/CheckCircleOutline";
import Close from "@mui/icons-material/Close";
import Snackbar, { type SnackbarOrigin } from "@mui/material/Snackbar";

type ToastProps = {
  open: boolean;
  title: string;
  description: string;
  onClose: () => void;
  autoHideDuration?: number;
  severity?: "success" | "error";
  anchorOrigin?: SnackbarOrigin;
  className?: string;
};

export const Toast = ({
  open,
  title,
  description,
  onClose,
  autoHideDuration = 6000,
  severity = "success",
  anchorOrigin = { vertical: "bottom", horizontal: "left" },
  className = "min-w-[380px]",
}: ToastProps) => (
  <Snackbar
    open={open}
    autoHideDuration={autoHideDuration}
    onClose={(_, reason) => reason !== "clickaway" && onClose()}
    anchorOrigin={anchorOrigin}
  >
    <div
      role={severity === "error" ? "alert" : "status"}
      className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-neutral-800 shadow-md ${className} ${
        severity === "error"
          ? "border-red-500 bg-red-50"
          : "border-green-500 bg-green-50"
      }`}
    >
      {severity === "error" ? (
        <ErrorOutline className="mt-0.5 text-red-500" />
      ) : (
        <CheckCircleOutline className="mt-0.5 text-green-500" />
      )}
      <div className="min-w-0 flex-1">
        <p className="font-poppins text-base font-medium">{title}</p>
        <p className="font-source text-sm">{description}</p>
      </div>
      <button type="button" aria-label="Close notification" onClick={onClose}>
        <Close className="text-neutral-500" fontSize="small" />
      </button>
    </div>
  </Snackbar>
);
