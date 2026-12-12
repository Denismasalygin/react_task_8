import { fireEvent, render, screen } from "@testing-library/react";
import { Table } from "@mui/material";
import { describe, expect, it, vi } from "vitest";
import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.types";
import { SortOrder } from "@/features/employees/model/SortOrder.types";
import EmployeeTableHead from "./EmployeeTableHead";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => {
    const messages: Record<string, string> = {
      avatar: "Аватар",
      firstName: "Имя",
      lastName: "Фамилия",
      email: "Электронная почта",
      department: "Отдел",
      position: "Должность",
      actions: "Действия",
    };

    return messages[key] ?? key;
  },
}));

describe("EmployeeTableHead", () => {
  it("отображает все заголовки колонок", () => {
    render(
      <Table>
        <EmployeeTableHead sortBy={null} order={SortOrder.Asc} onSortClick={vi.fn()} />
      </Table>,
    );

    expect(screen.getByText("Имя")).toBeInTheDocument();
    expect(screen.getByText("Фамилия")).toBeInTheDocument();
    expect(screen.getByText("Электронная почта")).toBeInTheDocument();
    expect(screen.getByText("Отдел")).toBeInTheDocument();
    expect(screen.getByText("Должность")).toBeInTheDocument();
  });

  it("передаёт событие сортировки при нажатии на заголовок", () => {
    let selectedField: string | undefined;

    const onSortClick = vi.fn((event: React.MouseEvent<HTMLElement>) => {
      selectedField = event.currentTarget.dataset.sortField;
    });

    render(
      <Table>
        <EmployeeTableHead sortBy={null} order={SortOrder.Asc} onSortClick={onSortClick} />
      </Table>,
    );

    fireEvent.click(screen.getByText("Имя"));

    expect(onSortClick).toHaveBeenCalledTimes(1);
    expect(selectedField).toBe(EmployeeSortField.FirstName);
  });

  it("передаёт выбранное поле для сортировки фамилии", () => {
    let selectedField: string | undefined;

    const onSortClick = vi.fn((event: React.MouseEvent<HTMLElement>) => {
      selectedField = event.currentTarget.dataset.sortField;
    });

    render(
      <Table>
        <EmployeeTableHead
          sortBy={EmployeeSortField.FirstName}
          order={SortOrder.Asc}
          onSortClick={onSortClick}
        />
      </Table>,
    );

    fireEvent.click(screen.getByText("Фамилия"));

    expect(selectedField).toBe(EmployeeSortField.LastName);
  });
});
