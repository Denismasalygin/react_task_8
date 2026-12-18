import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { Employee } from "@/features/employees/model/types/employee.types";
import type { EmployeesTableProps } from "../../model/EmployeesTableProps.types";

import EmployeesTableContainer from "./EmployeesTableContainer";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: Record<string, string>) => {
    const messages: Record<string, string> = {
      addEmployee: "Создать сотрудника",
      edit: "Редактировать",
      delete: "Удалить",
      viewDetails: "Просмотр сотрудника",
      close: "Закрыть",

      email: "Email",
      firstName: "Имя",
      lastName: "Фамилия",
      department: "Отдел",
      noDepartment: "Без отдела",
      position: "Должность",
      noPosition: "Без должности",
      role: "Роль",
      employeeRole: "Сотрудник",
      adminRole: "Администратор",

      cancel: "Отмена",
      update: "Сохранить изменения",
      updating: "Сохранение...",
      updateError: "Не удалось обновить сотрудника",

      confirmation: "Вы действительно хотите удалить сотрудника {name}?",
      deleteError: "Не удалось удалить сотрудника",
      deleting: "Удаление...",
    };

    let message = messages[key] ?? key;

    if (values) {
      Object.entries(values).forEach(([name, value]) => {
        message = message.replace(`{${name}}`, value);
      });
    }

    return message;
  },
}));

vi.mock("../EmployeesTable/EmployeesTable", () => ({
  default: (props: EmployeesTableProps) => {
    const employee: Employee = {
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

    const handleAdd = () => {
      props.onAddEmployee();
    };

    const handleEdit = () => {
      props.onEditEmployee(employee);
    };

    const handleDelete = () => {
      props.onDeleteEmployee(employee);
    };

    const handleView = () => {
      props.onViewEmployee(employee);
    };

    return (
      <div>
        <button type="button" onClick={handleAdd}>
          Тест: добавить
        </button>

        <button type="button" onClick={handleEdit}>
          Тест: редактировать
        </button>

        <button type="button" onClick={handleDelete}>
          Тест: удалить
        </button>

        <button type="button" onClick={handleView}>
          Тест: просмотр
        </button>
      </div>
    );
  },
}));

describe("EmployeesTableContainer", () => {
  it("открывает диалог добавления сотрудника", async () => {
    render(<EmployeesTableContainer />);

    fireEvent.click(screen.getByRole("button", { name: "Тест: добавить" }));

    expect(
      await screen.findByRole("dialog", {
        name: "Создать сотрудника",
      }),
    ).toBeInTheDocument();
  });

  it("открывает диалог редактирования выбранного сотрудника", async () => {
    render(<EmployeesTableContainer />);

    fireEvent.click(screen.getByRole("button", { name: "Тест: редактировать" }));

    const dialog = await screen.findByRole("dialog", {
      name: "Редактировать",
    });

    expect(dialog).toBeInTheDocument();

    expect(within(dialog).getByDisplayValue("anna@example.com")).toBeInTheDocument();

    expect(within(dialog).getByDisplayValue("Анна")).toBeInTheDocument();

    expect(within(dialog).getByDisplayValue("Иванова")).toBeInTheDocument();
  });

  it("открывает диалог удаления выбранного сотрудника", async () => {
    render(<EmployeesTableContainer />);

    fireEvent.click(screen.getByRole("button", { name: "Тест: удалить" }));

    const dialog = await screen.findByRole("dialog", {
      name: "Удалить",
    });

    expect(dialog).toBeInTheDocument();

    expect(
      await within(dialog).findByText("Вы действительно хотите удалить сотрудника Анна Иванова?"),
    ).toBeInTheDocument();
  });

  it("открывает диалог просмотра выбранного сотрудника", async () => {
    render(<EmployeesTableContainer />);

    fireEvent.click(screen.getByRole("button", { name: "Тест: просмотр" }));

    const dialog = await screen.findByRole("dialog", {
      name: "Просмотр сотрудника",
    });

    expect(dialog).toBeInTheDocument();

    expect(within(dialog).getByText("Анна Иванова")).toBeInTheDocument();
  });

  it("закрывает диалог после нажатия на кнопку отмены", async () => {
    render(<EmployeesTableContainer />);

    fireEvent.click(screen.getByRole("button", { name: "Тест: редактировать" }));

    const dialog = await screen.findByRole("dialog", {
      name: "Редактировать",
    });

    fireEvent.click(within(dialog).getByRole("button", { name: "Отмена" }));

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
