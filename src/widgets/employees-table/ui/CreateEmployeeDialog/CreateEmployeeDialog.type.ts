export interface CreateEmployeeDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export interface CreateEmployeeFormData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  department_id: string;
  position_id: string;
  role: "Employee" | "Admin";
}
