import { fireEvent, render, screen } from "@testing-library/react";
import { Table, TableBody } from "@mui/material";
import { describe, expect, it, vi } from "vitest";
import type { MouseEvent as ReactMouseEvent } from "react";
import type { Employee } from "@/features/employees/model/types/employee.types";
import type { EmployeeTableRowProps } from "../../model/EmployeeTableRowProps.types";
import EmployeeTableRow from "./EmployeeTableRow";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => {
    const messages: Record<string, string> = {
      actions: "Действия",
      viewDetails: "Просмотреть профиль",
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

function renderEmployeeRow(props: Partial<EmployeeTableRowProps> = {}) {
  const defaultProps: EmployeeTableRowProps = {
    employee: mockEmployee,
    canManage: false,
    onOpenMenu: vi.fn(),
    onViewEmployee: vi.fn(),
    ...props,
  };

  return {
    ...render(
      <Table>
        <TableBody>
          <EmployeeTableRow {...defaultProps} />
        </TableBody>
      </Table>,
    ),
    props: defaultProps,
  };
}

describe("EmployeeTableRow", () => {
  it("отображает информацию о сотруднике", () => {
    renderEmployeeRow();

    expect(screen.getByText("Анна")).toBeInTheDocument();
    expect(screen.getByText("Иванова")).toBeInTheDocument();
    expect(screen.getByText("anna@example.com")).toBeInTheDocument();
    expect(screen.getByText("Разработка")).toBeInTheDocument();
    expect(screen.getByText("Frontend-разработчик")).toBeInTheDocument();
  });

  it("отображает инициалы сотрудника, если аватар отсутствует", () => {
    renderEmployeeRow();

    expect(screen.getByText("АИ")).toBeInTheDocument();
  });

  it("отображает fallback email, если профиль отсутствует", () => {
    const employee = {
      ...mockEmployee,
      profile: null,
    };

    renderEmployeeRow({ employee });

    expect(screen.getByText("anna@example.com")).toBeInTheDocument();
  });

  it("отображает кнопку действий, если сотрудник может управлять профилем", () => {
    renderEmployeeRow({ canManage: true });

    expect(screen.getByRole("button", { name: "Действия" })).toBeInTheDocument();

    expect(screen.queryByRole("button", { name: "Просмотреть профиль" })).not.toBeInTheDocument();
  });

  it("открывает меню действий для выбранного сотрудника", () => {
    let receivedCurrentTarget: HTMLElement | null = null;
    let receivedEmployee: Employee | null = null;

    const onOpenMenu = vi.fn((event: ReactMouseEvent<HTMLElement>, employee: Employee) => {
      receivedCurrentTarget = event.currentTarget;
      receivedEmployee = employee;
    });

    renderEmployeeRow({
      canManage: true,
      onOpenMenu,
    });

    const button = screen.getByRole("button", {
      name: "Действия",
    });

    fireEvent.click(button);

    expect(onOpenMenu).toHaveBeenCalledTimes(1);
    expect(receivedCurrentTarget).toBe(button);
    expect(receivedEmployee).toEqual(mockEmployee);
  });

  it("отображает кнопку просмотра, если сотрудник не может управлять профилем", () => {
    renderEmployeeRow({ canManage: false });

    expect(
      screen.getByRole("button", {
        name: "Просмотреть профиль",
      }),
    ).toBeInTheDocument();

    expect(screen.queryByRole("button", { name: "Действия" })).not.toBeInTheDocument();
  });

  it("передаёт выбранного сотрудника в обработчик просмотра", () => {
    const onViewEmployee = vi.fn();

    renderEmployeeRow({
      canManage: false,
      onViewEmployee,
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Просмотреть профиль",
      }),
    );

    expect(onViewEmployee).toHaveBeenCalledTimes(1);
    expect(onViewEmployee).toHaveBeenCalledWith(mockEmployee);
  });
});
