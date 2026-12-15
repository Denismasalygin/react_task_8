import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import EmployeeAddButton from "./EmployeeAddButton";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => {
    const messages: Record<string, string> = {
      addEmployee: "Создать сотрудника",
    };

    return messages[key] ?? key;
  },
}));

describe("EmployeeAddButton", () => {
  it("отображается для администратора", () => {
    render(<EmployeeAddButton isAdmin={true} onClick={vi.fn()} />);

    expect(
      screen.getByRole("button", {
        name: "Создать сотрудника",
      }),
    ).toBeInTheDocument();
  });

  it("не отображается для обычного сотрудника", () => {
    render(<EmployeeAddButton isAdmin={false} onClick={vi.fn()} />);

    expect(
      screen.queryByRole("button", {
        name: "Создать сотрудника",
      }),
    ).not.toBeInTheDocument();
  });

  it("вызывает onClick при нажатии", () => {
    const onClick = vi.fn();

    render(<EmployeeAddButton isAdmin={true} onClick={vi.fn()} />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Создать сотрудника",
      }),
    );

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
