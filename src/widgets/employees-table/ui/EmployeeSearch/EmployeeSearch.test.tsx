import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import EmployeeSearch from "./EmployeeSearch";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => {
    const messages: Record<string, string> = {
      searchPlaceholder: "Поиск сотрудников",
    };

    return messages[key] ?? key;
  },
}));

describe("EmployeeSearch", () => {
  it("отображает поле поиска с переведённым placeholder", () => {
    render(<EmployeeSearch value="" onChange={vi.fn()} />);

    expect(screen.getByPlaceholderText("Поиск сотрудников")).toBeInTheDocument();
  });

  it("отображает переданное значение", () => {
    render(<EmployeeSearch value="Анна" onChange={vi.fn()} />);

    expect(screen.getByRole("textbox")).toHaveValue("Анна");
  });

  it("передаёт новое значение в onChange", () => {
    const onChange = vi.fn();

    render(<EmployeeSearch value="" onChange={onChange} />);

    fireEvent.change(screen.getByRole("textbox"), {
      target: {
        value: "Анна Иванова",
      },
    });

    expect(onChange).toHaveBeenCalledWith("Анна Иванова");
  });
});
