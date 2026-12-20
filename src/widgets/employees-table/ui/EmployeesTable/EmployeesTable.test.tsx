import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { EmployeeRole } from "@/features/employees/model/employee-role.enum";
import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.enum";
import { SortOrder } from "@/features/employees/model/SortOrder.enum";
import type { Employee } from "@/features/employees/model/types/employee.types";
import type { User } from "@/entities/user/model/user.type";

import { useEmployeesTable } from "../../hooks/useEmployeesTable";
import EmployeesTable from "./EmployeesTable";

vi.mock("../../hooks/useEmployeesTable", () => ({
  useEmployeesTable: vi.fn(),
}));

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => {
    const messages: Record<string, string> = {
      searchPlaceholder: "Поиск сотрудников",
      addEmployee: "Создать сотрудника",
      loadError: "Не удалось загрузить сотрудников",
      empty: "Сотрудники не найдены",
      firstName: "Имя",
      lastName: "Фамилия",
      email: "Электронная почта",
      department: "Отдел",
      position: "Должность",
      avatar: "Аватар",
      actions: "Действия",
      viewDetails: "Просмотреть профиль",
      edit: "Редактировать",
      editProfile: "Редактировать профиль",
      delete: "Удалить",
      retry: "Повторить",
      rowsPerPage: "Строк на странице",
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

const mockAdmin: User = {
  id: "admin-1",
  email: "admin@example.com",
  role: EmployeeRole.Admin,
};

const mockEmployeeUser: User = {
  id: "employee-1",
  email: "anna@example.com",
  role: EmployeeRole.Employee,
};

type EmployeesTableState = ReturnType<typeof useEmployeesTable>;

function createTableState(overrides: Partial<EmployeesTableState> = {}): EmployeesTableState {
  return {
    employees: mockEmployees,
    pagination: {
      page: 1,
      limit: 10,
      total: 20,
      totalPages: 2,
    },

    searchInput: "",
    handleSearchChange: vi.fn(),

    sortBy: null,
    order: SortOrder.Asc,
    handleSort: vi.fn(),

    page: 0,
    rowsPerPage: 10,
    handlePageChange: vi.fn(),
    handleRowsPerPageChange: vi.fn(),

    loading: false,
    error: null,
    handleRetry: vi.fn(),

    ...overrides,
  };
}

const mockUseEmployeesTable = vi.mocked(useEmployeesTable);

const mockAddEmployee = vi.fn();
const mockEditEmployee = vi.fn();
const mockDeleteEmployee = vi.fn();
const mockViewEmployee = vi.fn();

describe("EmployeesTable", () => {
  let tableState: EmployeesTableState;

  beforeEach(() => {
    vi.clearAllMocks();

    tableState = createTableState();

    mockUseEmployeesTable.mockReturnValue(tableState);

    useAuthStore.setState({
      user: mockAdmin,
      isAuthenticated: true,
      isAuthChecked: true,
    });
  });

  afterEach(() => {
    useAuthStore.setState({
      user: null,
      isAuthenticated: false,
      isAuthChecked: false,
    });
  });

  function renderTable() {
    return render(
      <EmployeesTable
        refreshKey={0}
        onAddEmployee={mockAddEmployee}
        onEditEmployee={mockEditEmployee}
        onDeleteEmployee={mockDeleteEmployee}
        onViewEmployee={mockViewEmployee}
      />,
    );
  }

  it("отображает заголовки таблицы и список сотрудников", () => {
    renderTable();

    expect(screen.getByText("Имя")).toBeInTheDocument();
    expect(screen.getByText("Фамилия")).toBeInTheDocument();
    expect(screen.getByText("Электронная почта")).toBeInTheDocument();
    expect(screen.getByText("Отдел")).toBeInTheDocument();
    expect(screen.getByText("Должность")).toBeInTheDocument();

    expect(screen.getByText("Анна")).toBeInTheDocument();
    expect(screen.getByText("Иван")).toBeInTheDocument();
    expect(screen.getByText("anna@example.com")).toBeInTheDocument();
    expect(screen.getByText("ivan@example.com")).toBeInTheDocument();
  });

  it("показывает кнопку создания сотрудника администратору", () => {
    renderTable();

    expect(
      screen.getByRole("button", {
        name: "Создать сотрудника",
      }),
    ).toBeInTheDocument();
  });

  it("вызывает onAddEmployee при нажатии на кнопку создания", () => {
    renderTable();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Создать сотрудника",
      }),
    );

    expect(mockAddEmployee).toHaveBeenCalledTimes(1);
  });

  it("не показывает кнопку создания обычному сотруднику", () => {
    useAuthStore.setState({
      user: mockEmployeeUser,
    });

    renderTable();

    expect(
      screen.queryByRole("button", {
        name: "Создать сотрудника",
      }),
    ).not.toBeInTheDocument();
  });

  it("передаёт новое значение поиска в handleSearchChange", () => {
    renderTable();

    fireEvent.change(screen.getByPlaceholderText("Поиск сотрудников"), {
      target: {
        value: "Анна",
      },
    });

    expect(tableState.handleSearchChange).toHaveBeenCalledWith("Анна");
  });

  it("передаёт выбранную колонку в handleSort", () => {
    renderTable();

    fireEvent.click(screen.getByText("Имя"));

    expect(tableState.handleSort).toHaveBeenCalledWith(EmployeeSortField.FirstName);
  });

  it("передаёт номер следующей страницы в handlePageChange", () => {
    renderTable();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Go to next page",
      }),
    );

    expect(tableState.handlePageChange).toHaveBeenCalledWith(expect.anything(), 1);
  });

  it("показывает индикатор загрузки и строки-заполнители", () => {
    mockUseEmployeesTable.mockReturnValue(
      createTableState({
        employees: [],
        loading: true,
      }),
    );

    const { container } = renderTable();

    expect(screen.getByRole("progressbar")).toBeInTheDocument();
    expect(screen.getByRole("status")).toBeInTheDocument();

    expect(container.querySelectorAll('tr[aria-hidden="true"]')).toHaveLength(10);
  });

  it("показывает сообщение, если список сотрудников пуст", () => {
    mockUseEmployeesTable.mockReturnValue(
      createTableState({
        employees: [],
      }),
    );

    renderTable();

    expect(screen.getByText("Сотрудники не найдены")).toBeInTheDocument();
  });

  it("показывает ошибку загрузки и позволяет повторить запрос", () => {
    tableState = createTableState({
      employees: [],
      error: "Network error",
    });

    mockUseEmployeesTable.mockReturnValue(tableState);

    renderTable();

    expect(screen.getByRole("alert")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Повторить",
      }),
    );

    expect(tableState.handleRetry).toHaveBeenCalledTimes(1);
  });

  it("открывает меню редактирования выбранного сотрудника", async () => {
    renderTable();

    fireEvent.click(
      screen.getAllByRole("button", {
        name: "Действия",
      })[0],
    );

    const editButton = await screen.findByRole("menuitem", {
      name: "Редактировать",
    });

    fireEvent.click(editButton);

    expect(mockEditEmployee).toHaveBeenCalledWith(mockEmployees[0]);
  });

  it("позволяет администратору удалить сотрудника", async () => {
    renderTable();

    fireEvent.click(
      screen.getAllByRole("button", {
        name: "Действия",
      })[0],
    );

    const deleteButton = await screen.findByRole("menuitem", {
      name: "Удалить",
    });

    fireEvent.click(deleteButton);

    expect(mockDeleteEmployee).toHaveBeenCalledWith(mockEmployees[0]);
  });

  it("показывает просмотр чужого профиля обычному сотруднику", () => {
    useAuthStore.setState({
      user: mockEmployeeUser,
    });

    renderTable();

    const viewButtons = screen.getAllByRole("button", {
      name: "Просмотреть профиль",
    });

    expect(viewButtons).toHaveLength(1);
  });

  it("открывает профиль другого сотрудника", () => {
    useAuthStore.setState({
      user: mockEmployeeUser,
    });

    renderTable();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Просмотреть профиль",
      }),
    );

    expect(mockViewEmployee).toHaveBeenCalledWith(mockEmployees[1]);
  });

  it("не позволяет обычному сотруднику удалить свой профиль", async () => {
    useAuthStore.setState({
      user: mockEmployeeUser,
    });

    renderTable();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Действия",
      }),
    );

    expect(
      await screen.findByRole("menuitem", {
        name: "Редактировать профиль",
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("menuitem", {
        name: "Удалить",
      }),
    ).not.toBeInTheDocument();
  });
});
