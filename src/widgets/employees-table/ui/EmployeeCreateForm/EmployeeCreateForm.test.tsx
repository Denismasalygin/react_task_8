import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Employee } from "@/features/employees/model/types/employee.types";
import { EmployeeRole } from "@/features/employees/model/employee-role.enum";
import { createEmployee } from "@/features/employees/api/createEmployee";
import EmployeeCreateForm from "./EmployeeCreateForm";

vi.mock("next-intl", () => ({
  useTranslations: (namespace: string) => (key: string) => {
    const messages: Record<string, string> = {
      "Employees.createForm.email": "Email",
      "Employees.createForm.password": "Password",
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
      "Employees.createForm.create": "Create",
      "Employees.createForm.creating": "Creating...",
      "Employees.createForm.createError": "Failed to create employee.",
      "Employees.createForm.optionsLoadError": "Failed to load options.",
      "Employees.createForm.validation.emailRequired": "Enter email",
      "Employees.createForm.validation.emailInvalid": "Enter valid email",
      "Employees.createForm.validation.passwordMinLength":
        "Password must contain at least 8 characters",
      "Employees.createForm.validation.firstNameRequired": "Enter first name",
      "Employees.createForm.validation.lastNameRequired": "Enter last name",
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

vi.mock("@/features/employees/api/createEmployee", () => ({
  createEmployee: vi.fn(),
}));

const mockEmployee: Employee = {
  id: "employee-1",
  email: "anna@example.com",
  role: EmployeeRole.Employee,
  created_at: "2026-01-01T00:00:00.000Z",
  department: null,
  position: null,
  profile: null,
};

describe("EmployeeCreateForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("проверяет обязательные поля перед созданием", async () => {
    render(<EmployeeCreateForm onClose={vi.fn()} onCreated={vi.fn()} />);

    fireEvent.click(screen.getByRole("button", { name: "Create" }));

    expect(await screen.findByText("Enter email")).toBeInTheDocument();

    expect(
      await screen.findByText("Password must contain at least 8 characters"),
    ).toBeInTheDocument();

    expect(createEmployee).not.toHaveBeenCalled();
  });

  it("создаёт сотрудника и вызывает onCreated", async () => {
    const onCreated = vi.fn();

    vi.mocked(createEmployee).mockResolvedValue(mockEmployee);

    render(<EmployeeCreateForm onClose={vi.fn()} onCreated={onCreated} />);

    fireEvent.change(screen.getByLabelText(/^Email/), {
      target: { value: "new@example.com" },
    });

    fireEvent.change(screen.getByLabelText(/^Password/), {
      target: { value: "Password123" },
    });

    fireEvent.change(screen.getByLabelText(/^First name/), {
      target: { value: "Иван" },
    });

    fireEvent.change(screen.getByLabelText(/^Last name/), {
      target: { value: "Иванов" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Create" }));

    await waitFor(() => {
      expect(createEmployee).toHaveBeenCalledWith({
        email: "new@example.com",
        password: "Password123",
        first_name: "Иван",
        last_name: "Иванов",
        department_id: null,
        position_id: null,
        role: EmployeeRole.Employee,
      });
    });

    expect(onCreated).toHaveBeenCalledTimes(1);
  });
});
