import { beforeEach, describe, expect, it, vi } from "vitest";
import { apiFetch } from "@/shared/lib/api";
import { EmployeeSortField } from "../model/employee-sort-field.enum";
import { SortOrder } from "../model/SortOrder.enum";
import type { GetEmployeesResponse } from "../model/types/GetEmployeesResponse.types";
import { getEmployees } from "./getEmployees";

vi.mock("@/shared/lib/api", () => ({
  apiFetch: vi.fn(),
}));

const apiFetchMock = vi.mocked(apiFetch);

function createMockResponse(ok: boolean, data?: unknown): Response {
  return {
    ok,
    json: vi.fn().mockResolvedValue(data),
  } as unknown as Response;
}

describe("getEmployees", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("формирует запрос с поиском, сортировкой и пагинацией", async () => {
    const responseData: GetEmployeesResponse = {
      users: [],
      pagination: {
        page: 2,
        limit: 10,
        total: 20,
        totalPages: 2,
      },
    };

    apiFetchMock.mockResolvedValue(createMockResponse(true, responseData));

    const result = await getEmployees({
      search: "  Anna Ivanova  ",
      sortBy: EmployeeSortField.FirstName,
      order: SortOrder.Desc,
      page: 2,
      limit: 10,
    });

    expect(apiFetchMock).toHaveBeenCalledWith(
      "/users?search=Anna+Ivanova&sortBy=first_name&order=desc&page=2&limit=10",
    );

    expect(result).toEqual(responseData);
  });

  it("не добавляет пустой поисковый запрос и параметры сортировки без выбранной колонки", async () => {
    apiFetchMock.mockResolvedValue(
      createMockResponse(true, {
        users: [],
        pagination: {
          page: 1,
          limit: 10,
          total: 0,
          totalPages: 0,
        },
      }),
    );

    await getEmployees({
      search: "   ",
      page: 1,
      limit: 10,
      order: SortOrder.Desc,
    });

    expect(apiFetchMock).toHaveBeenCalledWith("/users?page=1&limit=10");
  });

  it("выбрасывает ошибку при неуспешном ответе сервера", async () => {
    apiFetchMock.mockResolvedValue(createMockResponse(false));

    await expect(
      getEmployees({
        page: 1,
        limit: 10,
      }),
    ).rejects.toThrow("Failed to fetch employees");
  });
});
