import { act, renderHook } from "@testing-library/react";
import type { ChangeEvent } from "react";
import { describe, expect, it } from "vitest";
import { DEFAULT_PAGE, DEFAULT_ROWS_PER_PAGE } from "../constants";
import { useEmployeesPagination } from "./useEmployeesPagination";

describe("useEmployeesPagination", () => {
  it("инициализируется значениями по умолчанию", () => {
    const { result } = renderHook(() => useEmployeesPagination());

    expect(result.current.page).toBe(DEFAULT_PAGE);
    expect(result.current.requestedPage).toBe(DEFAULT_PAGE);
    expect(result.current.rowsPerPage).toBe(DEFAULT_ROWS_PER_PAGE);
  });

  it("запрашивает переход на другую страницу", () => {
    const { result } = renderHook(() => useEmployeesPagination());

    const newPage = DEFAULT_PAGE + 1;

    act(() => {
      result.current.handlePageChange(newPage, false);
    });

    expect(result.current.requestedPage).toBe(newPage);

    // Текущая страница изменится только после успешной загрузки.
    expect(result.current.page).toBe(DEFAULT_PAGE);
  });

  it("не переключает страницу во время загрузки", () => {
    const { result } = renderHook(() => useEmployeesPagination());

    act(() => {
      result.current.handlePageChange(DEFAULT_PAGE + 1, true);
    });

    expect(result.current.requestedPage).toBe(DEFAULT_PAGE);
  });

  it("не запрашивает повторно текущую страницу", () => {
    const { result } = renderHook(() => useEmployeesPagination());

    act(() => {
      result.current.handlePageChange(DEFAULT_PAGE, false);
    });

    expect(result.current.requestedPage).toBe(DEFAULT_PAGE);
  });

  it("обновляет отображаемую страницу после успешной загрузки", () => {
    const { result } = renderHook(() => useEmployeesPagination());

    const newPage = DEFAULT_PAGE + 1;

    act(() => {
      result.current.setLoadedPage(newPage);
    });

    expect(result.current.page).toBe(newPage);
  });

  it("изменяет количество строк и возвращает запрашиваемую страницу к начальной", () => {
    const { result } = renderHook(() => useEmployeesPagination());

    act(() => {
      result.current.setRequestedPage(DEFAULT_PAGE + 2);
    });

    const event = {
      target: {
        value: "25",
      },
    } as ChangeEvent<HTMLInputElement>;

    act(() => {
      result.current.handleRowsPerPageChange(event);
    });

    expect(result.current.rowsPerPage).toBe(25);
    expect(result.current.requestedPage).toBe(DEFAULT_PAGE);
  });
});
