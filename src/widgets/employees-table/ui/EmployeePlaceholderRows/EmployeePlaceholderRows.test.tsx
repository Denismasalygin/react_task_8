import { render } from "@testing-library/react";
import { Table, TableBody } from "@mui/material";
import { describe, expect, it } from "vitest";

import EmployeePlaceholderRows from "./EmployeePlaceholderRows";

describe("EmployeePlaceholderRows", () => {
  it("создаёт указанное количество строк", () => {
    const { container } = render(
      <Table>
        <TableBody>
          <EmployeePlaceholderRows count={3} />
        </TableBody>
      </Table>,
    );

    const rows = container.querySelectorAll("tbody tr");

    expect(rows).toHaveLength(3);
  });

  it("создаёт строки с атрибутом aria-hidden", () => {
    const { container } = render(
      <Table>
        <TableBody>
          <EmployeePlaceholderRows count={2} />
        </TableBody>
      </Table>,
    );

    const rows = container.querySelectorAll("tbody tr");

    rows.forEach((row) => {
      expect(row).toHaveAttribute("aria-hidden", "true");
    });
  });

  it("не создаёт строки при нулевом количестве", () => {
    const { container } = render(
      <Table>
        <TableBody>
          <EmployeePlaceholderRows count={0} />
        </TableBody>
      </Table>,
    );

    expect(container.querySelectorAll("tbody tr")).toHaveLength(0);
  });

  it("не создаёт строки при отрицательном количестве", () => {
    const { container } = render(
      <Table>
        <TableBody>
          <EmployeePlaceholderRows count={-2} />
        </TableBody>
      </Table>,
    );

    expect(container.querySelectorAll("tbody tr")).toHaveLength(0);
  });
});
