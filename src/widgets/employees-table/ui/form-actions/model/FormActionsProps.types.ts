export interface FormActionsProps {
  onCancel: () => void;
  isSubmitting: boolean;
  cancelLabel: string;
  submitLabel: string;
  submittingLabel: string;
}
