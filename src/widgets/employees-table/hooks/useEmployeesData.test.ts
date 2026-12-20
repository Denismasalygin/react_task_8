import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getEmployees } from "@/features/employees/api/getEmployees";
import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.enum";
import { SortOrder } from "@/features/employees/model/SortOrder.enum";
import type { Employee } from "@/features/employees/model/types/employee.types";
import type { GetEmployeesResponse } from "@/features/employees/model/types/GetEmployeesResponse.types";
import { DEFAULT_PAGE } from "../constants";
import type { UseEmployeesDataParams } from "../model/UseEmployeesDataParams.types";
import { useEmployeesData } from "./useEmployeesData";

vi.mock("@/features/employees/api/getEmployees", () => ({
  getEmployees: vi.fn(),
}));

const mockGetEmployees = vi.mocked(getEmployees);

const mockEmployee: Employee = {
  id: "employee-1",
  email: "anna@example.com",
  role: "Employee",
  created_at: "2026-01-01T00:00:00.000Z",
  department: null,
  position: null,
  profile: null,
};

function createResponse(
  users: Employee[] = [mockEmployee],
  page = 1,
  totalPages = 1,
): GetEmployeesResponse {
  return {
    users,
    pagination: {
      page,
      limit: 10,
      total: users.length,
      totalPages,
    },
  };
}

function createParams(overrides: Partial<UseEmployeesDataParams> = {}): UseEmployeesDataParams {
  return {
    search: "",
    sortBy: null,
    order: SortOrder.Asc,
    requestedPage: DEFAULT_PAGE,
    rowsPerPage: 10,
    loadErrorMessage: "Не удалось загрузить сотрудников",
    onPageLoaded: vi.fn(),
    onInvalidPage: vi.fn(),
    refreshKey: 0,
    ...overrides,
  };
}

describe("useEmployeesData", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("загружает сотрудников и сохраняет данные пагинации", async () => {
    const response = createResponse([mockEmployee], 1, 1);
    const onPageLoaded = vi.fn();

    mockGetEmployees.mockResolvedValue(response);

    const params = createParams({
      onPageLoaded,
      search: "Anna",
      sortBy: EmployeeSortField.FirstName,
      order: SortOrder.Desc,
      requestedPage: DEFAULT_PAGE,
      rowsPerPage: 10,
    });

    const { result } = renderHook(() => useEmployeesData(params));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.employees).toEqual([mockEmployee]);
    expect(result.current.pagination).toEqual(response.pagination);
    expect(result.current.error).toBeNull();

    expect(mockGetEmployees).toHaveBeenCalledWith({
      search: "Anna",
      sortBy: EmployeeSortField.FirstName,
      order: SortOrder.Desc,
      page: DEFAULT_PAGE + 1,
      limit: 10,
    });

    expect(onPageLoaded).toHaveBeenCalledWith(DEFAULT_PAGE);
  });

  it("показывает ошибку при неудачной загрузке", async () => {
    const onPageLoaded = vi.fn();

    mockGetEmployees.mockRejectedValue(new Error("Network error"));

    const params = createParams({ onPageLoaded });

    const { result } = renderHook(() => useEmployeesData(params));

    await waitFor(() => {
      expect(result.current.error).toBe("Не удалось загрузить сотрудников");
    });

    expect(result.current.loading).toBe(false);
    expect(result.current.employees).toEqual([]);
    expect(onPageLoaded).not.toHaveBeenCalled();
  });

  it("повторяет загрузку при вызове handleRetry", async () => {
    const response = createResponse();

    mockGetEmployees
      .mockRejectedValueOnce(new Error("Network error"))
      .mockResolvedValueOnce(response);

    const params = createParams();

    const { result } = renderHook(() => useEmployeesData(params));

    await waitFor(() => {
      expect(result.current.error).toBe("Не удалось загрузить сотрудников");
    });

    expect(mockGetEmployees).toHaveBeenCalledTimes(1);

    act(() => {
      result.current.handleRetry();
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.employees).toEqual([mockEmployee]);
    expect(result.current.error).toBeNull();
    expect(mockGetEmployees).toHaveBeenCalledTimes(2);
  });

  it("корректирует запрашиваемую страницу, если она больше последней доступной", async () => {
    const onInvalidPage = vi.fn();
    const onPageLoaded = vi.fn();

    mockGetEmployees.mockResolvedValue(createResponse([], 2, 2));

    const params = createParams({
      requestedPage: DEFAULT_PAGE + 4,
      onInvalidPage,
      onPageLoaded,
    });

    const { result } = renderHook(() => useEmployeesData(params));

    await waitFor(() => {
      expect(onInvalidPage).toHaveBeenCalledWith(Math.max(2 - 1, DEFAULT_PAGE));
    });

    expect(result.current.employees).toEqual([]);
    expect(onPageLoaded).not.toHaveBeenCalled();
    expect(result.current.loading).toBe(false);
  });

  it("не обновляет состояние устаревшим ответом", async () => {
    const oldEmployee: Employee = {
      ...mockEmployee,
      id: "old-employee",
      email: "old@example.com",
    };

    const newEmployee: Employee = {
      ...mockEmployee,
      id: "new-employee",
      email: "new@example.com",
    };

    let resolveOldRequest!: (response: GetEmployeesResponse) => void;

    const oldRequest = new Promise<GetEmployeesResponse>((resolve) => {
      resolveOldRequest = resolve;
    });

    const params = createParams();

    mockGetEmployees
      .mockReturnValueOnce(oldRequest)
      .mockResolvedValueOnce(createResponse([newEmployee]));

    const { result, rerender } = renderHook(
      ({ search }) =>
        useEmployeesData({
          ...params,
          search,
        }),
      {
        initialProps: {
          search: "old",
        },
      },
    );

    rerender({
      search: "new",
    });

    await waitFor(() => {
      expect(result.current.employees).toEqual([newEmployee]);
    });

    await act(async () => {
      resolveOldRequest(createResponse([oldEmployee]));
      await oldRequest;
    });

    expect(result.current.employees).toEqual([newEmployee]);
  });
});
