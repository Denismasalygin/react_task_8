import { Button, DialogActions } from "@mui/material";
import type { FormActionsProps } from "../model/FormActionsProps.types";
import styles from "./FormActions.module.scss";

export default function FormActions({
  onCancel,
  isSubmitting,
  cancelLabel,
  submitLabel,
  submittingLabel,
}: FormActionsProps) {
  return (
    <DialogActions className={styles.actions}>
      <Button
        type="button"
        variant="outlined"
        className={styles.cancelButton}
        onClick={onCancel}
        disabled={isSubmitting}
      >
        {cancelLabel}
      </Button>

      <Button
        type="submit"
        variant="contained"
        className={styles.submitButton}
        disabled={isSubmitting}
      >
        {isSubmitting ? submittingLabel : submitLabel}
      </Button>
    </DialogActions>
  );
}
