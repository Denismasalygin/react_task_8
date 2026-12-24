export interface EmployeeDeleteDialogProps {
  email: string;
  busy: boolean;
  error: string | null;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}
