import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EmployeeAction } from "../model/employee-action.enum";
import { useEmployeeDialogLabels } from "./useEmployeeDialogLabels";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => {
    const messages: Record<string, string> = {
      addEmployee: "Создать сотрудника",
      edit: "Редактировать",
      delete: "Удалить",
      viewDetails: "Просмотр сотрудника",
      close: "Закрыть",
    };

    return messages[key] ?? key;
  },
}));

describe("useEmployeeDialogLabels", () => {
  it.each([
    { action: EmployeeAction.Add, expectedTitle: "Создать сотрудника" },
    { action: EmployeeAction.Edit, expectedTitle: "Редактировать" },
    { action: EmployeeAction.Delete, expectedTitle: "Удалить" },
    { action: EmployeeAction.View, expectedTitle: "Просмотр сотрудника" },
  ])("возвращает правильный заголовок для действия $action", ({ action, expectedTitle }) => {
    const { result } = renderHook(() => useEmployeeDialogLabels(action));

    expect(result.current.title).toBe(expectedTitle);
    expect(result.current.closeLabel).toBe("Закрыть");
  });

  it("возвращает пустой заголовок, если действие не задано", () => {
    const { result } = renderHook(() => useEmployeeDialogLabels());

    expect(result.current.title).toBe("");
    expect(result.current.closeLabel).toBe("Закрыть");
  });
});
