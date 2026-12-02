import { Button } from "@/components/common/Button";
import { Dialogue } from "@/components/common/Dialogue";

type DeleteMemberDialogueProps = {
  open: boolean;
  isSubmitting: boolean;
  errorText?: string;
  onClose: () => void;
  onConfirm: () => void;
};

export const DeleteMemberDialogue = ({
  open,
  isSubmitting,
  errorText,
  onClose,
  onConfirm,
}: DeleteMemberDialogueProps) => (
  <Dialogue
    open={open}
    onClose={onClose}
    header="Delete this applicant?"
    text="Deleting this member will permanently remove them from the members management database. Please confirm before continuing."
    errorText={errorText}
  >
    <div className="flex w-full justify-center gap-4">
      <Button
        type="button"
        variant="secondary"
        size="sm"
        disabled={isSubmitting}
        onClick={onClose}
      >
        Cancel
      </Button>
      <Button
        type="button"
        size="sm"
        disabled={isSubmitting}
        onClick={onConfirm}
      >
        {isSubmitting ? "Updating..." : "Confirm"}
      </Button>
    </div>
  </Dialogue>
);
