import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import EmployeeLoadError from "./EmployeeLoadError";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => {
    const messages: Record<string, string> = {
      retry: "Повторить",
    };

    return messages[key] ?? key;
  },
}));

describe("EmployeeLoadError", () => {
  it("отображает переданное сообщение об ошибке", () => {
    render(<EmployeeLoadError message="Не удалось загрузить сотрудников" onRetry={vi.fn()} />);

    expect(screen.getByRole("alert")).toHaveTextContent("Не удалось загрузить сотрудников");
  });

  it("отображает кнопку повторной загрузки", () => {
    render(<EmployeeLoadError message="Ошибка загрузки" onRetry={vi.fn()} />);

    expect(
      screen.getByRole("button", {
        name: "Повторить",
      }),
    ).toBeInTheDocument();
  });

  it("вызывает onRetry при нажатии на кнопку", () => {
    const onRetry = vi.fn();

    render(<EmployeeLoadError message="Ошибка загрузки" onRetry={onRetry} />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Повторить",
      }),
    );

    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
