import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { Employee } from "@/features/employees/model/types/employee.types";
import { EmployeeAction } from "../../model/employee-action.enum";
import type { ActiveDialog } from "../../model/ActiveDialog.types";
import EmployeeDialog from "./EmployeeDialog";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => {
    const messages: Record<string, string> = {
      addEmployee: "Создать сотрудника",
      edit: "Редактировать",
      delete: "Удалить",
      viewDetails: "Просмотр сотрудника",
      close: "Закрыть",
    };

    return messages[key] ?? key;
  },
}));

const mockEmployee: Employee = {
  id: "employee-1",
  email: "anna@example.com",
  role: "Employee",
  created_at: "2026-01-01T00:00:00.000Z",
  department: {
    id: "department-1",
    name: "Разработка",
  },
  position: {
    id: "position-1",
    name: "Frontend-разработчик",
  },
  profile: {
    first_name: "Анна",
    last_name: "Иванова",
    full_name: "Анна Иванова",
    avatar: null,
  },
};

function createDialog(action: EmployeeAction): ActiveDialog {
  return {
    action,
    employee: mockEmployee,
  };
}

describe("EmployeeDialog", () => {
  it("не отображается, если dialog равен null", () => {
    render(<EmployeeDialog dialog={null} onClose={vi.fn()} />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("отображает заголовок добавления сотрудника", async () => {
    render(
      <EmployeeDialog
        dialog={{
          action: EmployeeAction.Add,
          employee: null,
        }}
        onClose={vi.fn()}
      />,
    );

    expect(
      await screen.findByRole("dialog", {
        name: "Создать сотрудника",
      }),
    ).toBeInTheDocument();
  });

  it.each([
    {
      action: EmployeeAction.Edit,
      title: "Редактировать",
    },
    {
      action: EmployeeAction.Delete,
      title: "Удалить",
    },
    {
      action: EmployeeAction.View,
      title: "Просмотр сотрудника",
    },
  ])("отображает заголовок и данные сотрудника для действия $action", async ({ action, title }) => {
    render(<EmployeeDialog dialog={createDialog(action)} onClose={vi.fn()} />);

    expect(await screen.findByRole("dialog", { name: title })).toBeInTheDocument();

    expect(screen.getByText("Анна Иванова")).toBeInTheDocument();
  });

  it("отображает email, если полное имя отсутствует", async () => {
    const employee = {
      ...mockEmployee,
      profile: null,
    };

    render(
      <EmployeeDialog
        dialog={{
          action: EmployeeAction.View,
          employee,
        }}
        onClose={vi.fn()}
      />,
    );

    expect(await screen.findByText("anna@example.com")).toBeInTheDocument();
  });

  it("вызывает onClose при нажатии на кнопку закрытия", async () => {
    const onClose = vi.fn();

    render(<EmployeeDialog dialog={createDialog(EmployeeAction.Edit)} onClose={onClose} />);

    fireEvent.click(
      await screen.findByRole("button", {
        name: "Закрыть",
      }),
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("передаёт onClose при закрытии диалога", () => {
    const onClose = vi.fn();

    render(<EmployeeDialog dialog={createDialog(EmployeeAction.Edit)} onClose={onClose} />);

    fireEvent.keyDown(screen.getByRole("dialog"), {
      key: "Escape",
    });

    expect(onClose).toHaveBeenCalled();
  });
});
