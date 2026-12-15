import { fireEvent, render, screen } from "@testing-library/react";
import { Table, TableBody } from "@mui/material";
import { describe, expect, it, vi } from "vitest";
import type { MouseEvent as ReactMouseEvent } from "react";
import type { Employee } from "@/features/employees/model/types/employee.types";
import type { EmployeeTableRowsProps } from "../../model/EmployeeTableRowsProps.types";
import EmployeeTableRows from "./EmployeeTableRows";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => {
    const messages: Record<string, string> = {
      actions: "Действия",
      viewDetails: "Просмотреть профиль",
    };

    return messages[key] ?? key;
  },
}));

const mockEmployees: Employee[] = [
  {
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
  },
  {
    id: "employee-2",
    email: "ivan@example.com",
    role: "Employee",
    created_at: "2026-01-01T00:00:00.000Z",
    department: {
      id: "department-2",
      name: "Дизайн",
    },
    position: {
      id: "position-2",
      name: "UI/UX-дизайнер",
    },
    profile: {
      first_name: "Иван",
      last_name: "Петров",
      full_name: "Иван Петров",
      avatar: null,
    },
  },
];

function renderEmployeeRows(props: Partial<EmployeeTableRowsProps> = {}) {
  const defaultProps: EmployeeTableRowsProps = {
    employees: mockEmployees,
    currentUserId: "employee-1",
    isAdmin: false,
    onOpenMenu: vi.fn(),
    onViewEmployee: vi.fn(),
    ...props,
  };

  return {
    ...render(
      <Table>
        <TableBody>
          <EmployeeTableRows {...defaultProps} />
        </TableBody>
      </Table>,
    ),
    props: defaultProps,
  };
}

describe("EmployeeTableRows", () => {
  it("отображает всех сотрудников из массива", () => {
    renderEmployeeRows();

    expect(screen.getByText("Анна")).toBeInTheDocument();
    expect(screen.getByText("Иван")).toBeInTheDocument();
    expect(screen.getByText("anna@example.com")).toBeInTheDocument();
    expect(screen.getByText("ivan@example.com")).toBeInTheDocument();
  });

  it("позволяет администратору управлять всеми сотрудниками", () => {
    renderEmployeeRows({
      isAdmin: true,
    });

    const actionButtons = screen.getAllByRole("button", {
      name: "Действия",
    });

    expect(actionButtons).toHaveLength(2);

    expect(
      screen.queryByRole("button", {
        name: "Просмотреть профиль",
      }),
    ).not.toBeInTheDocument();
  });

  it("позволяет обычному сотруднику управлять только собственным профилем", () => {
    renderEmployeeRows({
      isAdmin: false,
      currentUserId: "employee-1",
    });

    expect(screen.getAllByRole("button", { name: "Действия" })).toHaveLength(1);

    expect(
      screen.getAllByRole("button", {
        name: "Просмотреть профиль",
      }),
    ).toHaveLength(1);
  });

  it("позволяет просматривать профиль другого сотрудника", () => {
    const onViewEmployee = vi.fn();

    renderEmployeeRows({
      isAdmin: false,
      currentUserId: "employee-1",
      onViewEmployee,
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Просмотреть профиль",
      }),
    );

    expect(onViewEmployee).toHaveBeenCalledTimes(1);
    expect(onViewEmployee).toHaveBeenCalledWith(mockEmployees[1]);
  });

  it("передаёт правильного сотрудника при открытии меню действий", () => {
    let receivedCurrentTarget: HTMLElement | null = null;
    let receivedEmployee: Employee | null = null;

    const onOpenMenu = vi.fn((event: ReactMouseEvent<HTMLElement>, employee: Employee) => {
      receivedCurrentTarget = event.currentTarget;
      receivedEmployee = employee;
    });

    renderEmployeeRows({
      isAdmin: false,
      currentUserId: "employee-1",
      onOpenMenu,
    });

    const actionButton = screen.getByRole("button", {
      name: "Действия",
    });

    fireEvent.click(actionButton);

    expect(onOpenMenu).toHaveBeenCalledTimes(1);
    expect(receivedCurrentTarget).toBe(actionButton);
    expect(receivedEmployee).toEqual(mockEmployees[0]);
  });

  it("не отображает строки, если массив сотрудников пустой", () => {
    renderEmployeeRows({
      employees: [],
    });

    expect(screen.queryAllByRole("row")).toHaveLength(0);
  });
});
