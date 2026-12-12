import type { ActiveDialog } from "./ActiveDialog.types";

export interface EmployeeDialogProps {
  dialog: ActiveDialog | null;
  onClose: () => void;
  onCreated: () => void;
  onUpdated: () => void;
  onDeleted: () => void;
}
