import { render, screen } from "@testing-library/react";
import { Table, TableBody } from "@mui/material";
import { describe, expect, it } from "vitest";

import EmployeeTableStatusRow from "./EmployeeTableStatusRow";

describe("EmployeeTableStatusRow", () => {
  it("отображает переданное сообщение", () => {
    render(
      <Table>
        <TableBody>
          <EmployeeTableStatusRow message="Сотрудники не найдены" height={280} />
        </TableBody>
      </Table>,
    );

    expect(screen.getByText("Сотрудники не найдены")).toBeInTheDocument();
  });

  it("создаёт одну строку таблицы", () => {
    const { container } = render(
      <Table>
        <TableBody>
          <EmployeeTableStatusRow message="Нет данных" height={280} />
        </TableBody>
      </Table>,
    );

    expect(container.querySelectorAll("tbody tr")).toHaveLength(1);
  });
});
