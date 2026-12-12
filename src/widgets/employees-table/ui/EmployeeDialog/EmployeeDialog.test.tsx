import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { Employee } from "@/features/employees/model/types/employee.types";
import type { ActiveDialog } from "../../model/ActiveDialog.types";
import type { EmployeeCreateFormProps } from "../../model/EmployeeCreateFormProps.types";
import type { EmployeeEditFormProps } from "../../model/EmployeeEditFormProps.types";

import { EmployeeAction } from "../../model/employee-action.enum";
import EmployeeDialog from "./EmployeeDialog";

// Мокаем переводы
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

// Мокаем форму создания
vi.mock("../EmployeeCreateForm/EmployeeCreateForm", () => ({
  default: ({ onCreated, onClose }: EmployeeCreateFormProps) => (
    <div data-testid="employee-create-form">
      <button type="button" onClick={onCreated}>
        Завершить создание
      </button>

      <button type="button" onClick={onClose}>
        Отменить создание
      </button>
    </div>
  ),
}));

// Мокаем форму редактирования
vi.mock("../EmployeeEditForm/EmployeeEditForm", () => ({
  default: ({ onUpdated, onClose }: EmployeeEditFormProps) => (
    <div data-testid="employee-edit-form">
      <button type="button" onClick={onUpdated}>
        Завершить редактирование
      </button>

      <button type="button" onClick={onClose}>
        Отменить редактирование
      </button>
    </div>
  ),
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

function createDialog(action: EmployeeAction, employee = mockEmployee): ActiveDialog {
  return {
    action,
    employee: action === EmployeeAction.Add ? null : employee,
  };
}

describe("EmployeeDialog", () => {
  it("не отображается, если dialog равен null", () => {
    render(
      <EmployeeDialog dialog={null} onClose={vi.fn()} onCreated={vi.fn()} onUpdated={vi.fn()} />,
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("отображает заголовок и форму создания сотрудника", async () => {
    render(
      <EmployeeDialog
        dialog={createDialog(EmployeeAction.Add)}
        onClose={vi.fn()}
        onCreated={vi.fn()}
        onUpdated={vi.fn()}
      />,
    );

    expect(
      await screen.findByRole("dialog", {
        name: "Создать сотрудника",
      }),
    ).toBeInTheDocument();

    expect(screen.getByTestId("employee-create-form")).toBeInTheDocument();
  });

  it("передаёт onCreated в форму создания", async () => {
    const onCreated = vi.fn();

    render(
      <EmployeeDialog
        dialog={createDialog(EmployeeAction.Add)}
        onClose={vi.fn()}
        onCreated={onCreated}
        onUpdated={vi.fn()}
      />,
    );

    fireEvent.click(
      await screen.findByRole("button", {
        name: "Завершить создание",
      }),
    );

    expect(onCreated).toHaveBeenCalledTimes(1);
  });

  it("отображает заголовок и форму редактирования сотрудника", async () => {
    render(
      <EmployeeDialog
        dialog={createDialog(EmployeeAction.Edit)}
        onClose={vi.fn()}
        onCreated={vi.fn()}
        onUpdated={vi.fn()}
      />,
    );

    expect(
      await screen.findByRole("dialog", {
        name: "Редактировать",
      }),
    ).toBeInTheDocument();

    expect(screen.getByTestId("employee-edit-form")).toBeInTheDocument();
  });

  it("передаёт onUpdated в форму редактирования", async () => {
    const onUpdated = vi.fn();

    render(
      <EmployeeDialog
        dialog={createDialog(EmployeeAction.Edit)}
        onClose={vi.fn()}
        onCreated={vi.fn()}
        onUpdated={onUpdated}
      />,
    );

    fireEvent.click(
      await screen.findByRole("button", {
        name: "Завершить редактирование",
      }),
    );

    expect(onUpdated).toHaveBeenCalledTimes(1);
  });

  it.each([
    {
      action: EmployeeAction.Delete,
      title: "Удалить",
    },
    {
      action: EmployeeAction.View,
      title: "Просмотр сотрудника",
    },
  ])("отображает заголовок и данные сотрудника для действия $action", async ({ action, title }) => {
    render(
      <EmployeeDialog
        dialog={createDialog(action)}
        onClose={vi.fn()}
        onCreated={vi.fn()}
        onUpdated={vi.fn()}
      />,
    );

    expect(
      await screen.findByRole("dialog", {
        name: title,
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("Анна Иванова")).toBeInTheDocument();
  });

  it("отображает email, если полное имя отсутствует", async () => {
    const employeeWithoutName: Employee = {
      ...mockEmployee,
      profile: null,
    };

    render(
      <EmployeeDialog
        dialog={createDialog(EmployeeAction.View, employeeWithoutName)}
        onClose={vi.fn()}
        onCreated={vi.fn()}
        onUpdated={vi.fn()}
      />,
    );

    expect(await screen.findByText("anna@example.com")).toBeInTheDocument();
  });

  it("вызывает onClose при нажатии на кнопку закрытия", async () => {
    const onClose = vi.fn();

    render(
      <EmployeeDialog
        dialog={createDialog(EmployeeAction.View)}
        onClose={onClose}
        onCreated={vi.fn()}
        onUpdated={vi.fn()}
      />,
    );

    fireEvent.click(
      await screen.findByRole("button", {
        name: "Закрыть",
      }),
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("вызывает onClose при нажатии Escape", async () => {
    const onClose = vi.fn();

    render(
      <EmployeeDialog
        dialog={createDialog(EmployeeAction.View)}
        onClose={onClose}
        onCreated={vi.fn()}
        onUpdated={vi.fn()}
      />,
    );

    const dialog = await screen.findByRole("dialog");

    fireEvent.keyDown(dialog, {
      key: "Escape",
      code: "Escape",
    });

    expect(onClose).toHaveBeenCalled();
  });
});
