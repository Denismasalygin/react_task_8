import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.enum";
import { SortOrder } from "@/features/employees/model/SortOrder.enum";
import { useEmployeesSorting } from "./useEmployeesSorting";

describe("useEmployeesSorting", () => {
  it("начинает без активной сортировки", () => {
    const { result } = renderHook(() => useEmployeesSorting());

    expect(result.current.sortBy).toBeNull();
    expect(result.current.order).toBe(SortOrder.Asc);
  });

  it("включает сортировку по возрастанию при выборе новой колонки", () => {
    const { result } = renderHook(() => useEmployeesSorting());

    act(() => {
      result.current.handleSort(EmployeeSortField.FirstName);
    });

    expect(result.current.sortBy).toBe(EmployeeSortField.FirstName);
    expect(result.current.order).toBe(SortOrder.Asc);
  });

  it("переключает сортировку с возрастания на убывание", () => {
    const { result } = renderHook(() => useEmployeesSorting());

    act(() => {
      result.current.handleSort(EmployeeSortField.FirstName);
    });

    act(() => {
      result.current.handleSort(EmployeeSortField.FirstName);
    });

    expect(result.current.sortBy).toBe(EmployeeSortField.FirstName);
    expect(result.current.order).toBe(SortOrder.Desc);
  });

  it("сбрасывает сортировку после третьего нажатия", () => {
    const { result } = renderHook(() => useEmployeesSorting());

    act(() => {
      result.current.handleSort(EmployeeSortField.FirstName);
    });

    act(() => {
      result.current.handleSort(EmployeeSortField.FirstName);
    });

    act(() => {
      result.current.handleSort(EmployeeSortField.FirstName);
    });

    expect(result.current.sortBy).toBeNull();
    expect(result.current.order).toBe(SortOrder.Asc);
  });

  it("начинает сортировку по новой колонке с возрастания", () => {
    const { result } = renderHook(() => useEmployeesSorting());

    act(() => {
      result.current.handleSort(EmployeeSortField.FirstName);
    });

    act(() => {
      result.current.handleSort(EmployeeSortField.FirstName);
    });

    expect(result.current.order).toBe(SortOrder.Desc);

    act(() => {
      result.current.handleSort(EmployeeSortField.LastName);
    });

    expect(result.current.sortBy).toBe(EmployeeSortField.LastName);
    expect(result.current.order).toBe(SortOrder.Asc);
  });
});
