export interface EmployeeActionsMenuProps {
  anchorEl: HTMLElement | null;
  isAdmin: boolean;
  canDelete: boolean;
  onClose: () => void;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}
