import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Employee } from "@/features/employees/model/types/employee.types";
import { EmployeeRole } from "@/features/employees/model/employee-role.enum";
import { updateEmployee } from "@/features/employees/api/updateEmployee";
import EmployeeEditForm from "./EmployeeEditForm";

vi.mock("next-intl", () => ({
  useTranslations: (namespace: string) => (key: string) => {
    const messages: Record<string, string> = {
      "Employees.createForm.email": "Email",
      "Employees.createForm.firstName": "First name",
      "Employees.createForm.lastName": "Last name",
      "Employees.createForm.department": "Department",
      "Employees.createForm.noDepartment": "No department",
      "Employees.createForm.position": "Position",
      "Employees.createForm.noPosition": "No position",
      "Employees.createForm.role": "Role",
      "Employees.createForm.employeeRole": "Employee",
      "Employees.createForm.adminRole": "Administrator",
      "Employees.createForm.cancel": "Cancel",
      "Employees.createForm.optionsLoadError": "Failed to load options.",
      "Employees.createForm.validation.emailRequired": "Enter email",
      "Employees.createForm.validation.emailInvalid": "Enter valid email",
      "Employees.createForm.validation.firstNameRequired": "Enter first name",
      "Employees.createForm.validation.lastNameRequired": "Enter last name",

      "Employees.editForm.update": "Save changes",
      "Employees.editForm.updating": "Saving...",
      "Employees.editForm.updateError": "Failed to update employee.",
    };

    return messages[`${namespace}.${key}`] ?? key;
  },
}));

vi.mock("../../hooks/useEmployeeFormOptions", () => ({
  default: () => ({
    departments: [
      {
        id: "department-1",
        name: "Development",
      },
    ],
    positions: [
      {
        id: "position-1",
        name: "Frontend developer",
      },
    ],
    isLoadingOptions: false,
    hasOptionsError: false,
  }),
}));

vi.mock("@/features/employees/api/updateEmployee", () => ({
  updateEmployee: vi.fn(),
}));

const mockEmployee: Employee = {
  id: "employee-1",
  email: "anna@example.com",
  role: EmployeeRole.Employee,
  created_at: "2026-01-01T00:00:00.000Z",
  department: {
    id: "department-1",
    name: "Development",
  },
  position: {
    id: "position-1",
    name: "Frontend developer",
  },
  profile: {
    first_name: "Анна",
    last_name: "Иванова",
    full_name: "Анна Иванова",
    avatar: null,
  },
};

describe("EmployeeEditForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("заполняет поля текущими данными сотрудника", () => {
    render(<EmployeeEditForm employee={mockEmployee} onClose={vi.fn()} onUpdated={vi.fn()} />);

    expect(screen.getByLabelText(/^Email/)).toHaveValue("anna@example.com");
    expect(screen.getByLabelText(/^First name/)).toHaveValue("Анна");
    expect(screen.getByLabelText(/^Last name/)).toHaveValue("Иванова");

    expect(screen.queryByLabelText(/^Password/)).not.toBeInTheDocument();
  });

  it("обновляет сотрудника и вызывает onUpdated", async () => {
    const onUpdated = vi.fn();

    vi.mocked(updateEmployee).mockResolvedValue(mockEmployee);

    render(<EmployeeEditForm employee={mockEmployee} onClose={vi.fn()} onUpdated={onUpdated} />);

    fireEvent.change(screen.getByLabelText(/^First name/), {
      target: { value: "Мария" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));

    await waitFor(() => {
      expect(updateEmployee).toHaveBeenCalledWith("employee-1", {
        email: "anna@example.com",
        first_name: "Мария",
        last_name: "Иванова",
        department_id: "department-1",
        position_id: "position-1",
        role: EmployeeRole.Employee,
      });
    });

    expect(onUpdated).toHaveBeenCalledTimes(1);
  });
});
