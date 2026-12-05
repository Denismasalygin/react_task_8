import type { Employee } from "@/features/employees/model/types/employee.types";

export interface EmployeesTableProps {
    onAddEmployee: () => void;
    onEditEmployee: (employee: Employee) => void;
    onDeleteEmployee: (employee: Employee) => void;
    onViewEmployee: (employee: Employee) => void;
}
