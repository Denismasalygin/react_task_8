import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Employee } from "@/features/employees/model/types/employee.types";
import { deleteEmployee } from "@/features/employees/api/deleteEmployee";
import EmployeeDeleteForm from "./EmployeeDeleteForm";

vi.mock("next-intl", () => ({
  useTranslations: (namespace: string) => (key: string, values?: Record<string, string>) => {
    const messages: Record<string, string> = {
      "Employees.deleteForm.confirmation": "Are you sure you want to delete employee {name}?",
      "Employees.deleteForm.cancel": "Cancel",
      "Employees.deleteForm.delete": "Delete",
      "Employees.deleteForm.deleting": "Deleting...",
      "Employees.deleteForm.deleteError": "Failed to delete employee.",
    };

    const message = messages[`${namespace}.${key}`] ?? key;

    return values?.name ? message.replace("{name}", values.name) : message;
  },
}));

vi.mock("@/features/employees/api/deleteEmployee", () => ({
  deleteEmployee: vi.fn(),
}));

const mockEmployee: Employee = {
  id: "employee-1",
  email: "anna@example.com",
  role: "Employee",
  created_at: "2026-01-01T00:00:00.000Z",
  department: null,
  position: null,
  profile: {
    first_name: "Анна",
    last_name: "Иванова",
    full_name: "Анна Иванова",
    avatar: null,
  },
};

describe("EmployeeDeleteForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("удаляет сотрудника и вызывает onDeleted", async () => {
    const onDeleted = vi.fn();

    vi.mocked(deleteEmployee).mockResolvedValue(undefined);

    render(<EmployeeDeleteForm employee={mockEmployee} onClose={vi.fn()} onDeleted={onDeleted} />);

    expect(
      screen.getByText("Are you sure you want to delete employee Анна Иванова?"),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Delete" }));

    await waitFor(() => {
      expect(deleteEmployee).toHaveBeenCalledWith("employee-1");
    });

    expect(onDeleted).toHaveBeenCalledTimes(1);
  });

  it("показывает ошибку, если удалить сотрудника не удалось", async () => {
    const onDeleted = vi.fn();

    vi.mocked(deleteEmployee).mockRejectedValue(new Error("Delete failed"));

    render(<EmployeeDeleteForm employee={mockEmployee} onClose={vi.fn()} onDeleted={onDeleted} />);

    fireEvent.click(screen.getByRole("button", { name: "Delete" }));

    expect(await screen.findByText("Failed to delete employee.")).toBeInTheDocument();

    expect(onDeleted).not.toHaveBeenCalled();
  });
});
