import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Dialogue } from "@/components/common/Dialogue";
import { theme } from "@/styles/Theme";
import formatJoinedTerm from "@/utils/formatJoinedTerm";

type CreateProjectDialogueProps = {
  open: boolean;
  loading: boolean;
  error?: Error;
  onClose: () => void;
  onConfirm: (projectName: string) => Promise<boolean>;
};

export const CreateProjectDialogue = ({
  open,
  loading,
  error,
  onClose,
  onConfirm,
}: CreateProjectDialogueProps) => {
  const [projectName, setProjectName] = useState("");
  const [nameError, setNameError] = useState<string>();
  const currentTerm = formatJoinedTerm(new Date().toISOString()).replace(
    /^(\w)\w* /,
    "$1"
  );

  const handleClose = () => {
    setProjectName("");
    setNameError(undefined);
    onClose();
  };

  const handleConfirm = () => {
    const trimmedName = projectName.trim();
    if (!trimmedName || loading) {
      if (!trimmedName) {
        setNameError("Enter a project name.");
      }
      return;
    }

    setNameError(undefined);
    void onConfirm(trimmedName).then((created) => {
      if (created) {
        setProjectName("");
        setNameError(undefined);
      }
    });
  };

  return (
    <Dialogue
      open={open}
      onClose={handleClose}
      header="Add New Project"
      text={`This action will add a new Project to ${currentTerm}.`}
      errorText={
        nameError ??
        (error ? "Failed to create project. Please try again." : undefined)
      }
      width="430px"
      className="!p-10"
      actionsClassName="!mt-5 !h-auto"
      headerClassName="text-center font-poppins text-[28px] font-semibold leading-[1.4] text-blue"
    >
      <div className="flex w-full flex-col gap-5">
        <input
          value={projectName}
          onChange={(event) => {
            setProjectName(event.target.value);
            setNameError(undefined);
          }}
          placeholder="Insert Name"
          aria-label="Project name"
          className="w-full rounded-[4px] border bg-white px-5 py-2.5 font-source text-base leading-normal text-neutral-800 outline-none placeholder:text-neutral-400"
          style={{ borderColor: theme.colors.greys.checkbox_border }}
        />
        <div className="flex w-full gap-[10px]">
          <Button
            variant="secondary"
            size="sm"
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="flex-1 min-w-0 !m-0 flex items-center justify-center whitespace-nowrap px-8 py-[13px]"
          >
            <span className="font-poppins text-[16px] font-normal">Cancel</span>
          </Button>
          <Button
            variant="primary"
            size="sm"
            type="button"
            onClick={handleConfirm}
            disabled={loading}
            className="flex-1 min-w-0 !m-0 flex items-center justify-center whitespace-nowrap px-8 py-[13px]"
          >
            <span className="font-poppins text-[16px] font-normal">
              {loading ? "Confirming..." : "Confirm"}
            </span>
          </Button>
        </div>
      </div>
    </Dialogue>
  );
};
