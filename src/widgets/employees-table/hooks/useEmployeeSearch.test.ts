import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SEARCH_DEBOUNCE_DELAY } from "../constants";
import { useEmployeeSearch } from "./useEmployeeSearch";

describe("useEmployeeSearch", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("инициализируется с пустой строкой", () => {
    const { result } = renderHook(() => useEmployeeSearch());

    expect(result.current.searchInput).toBe("");
    expect(result.current.search).toBe("");
  });

  it("сохраняет введённый текст в поле поиска", () => {
    const { result } = renderHook(() => useEmployeeSearch());

    act(() => {
      result.current.handleSearchInputChange("Anna");
    });

    expect(result.current.searchInput).toBe("Anna");
  });

  it("применяет поиск только после debounce", () => {
    const { result } = renderHook(() => useEmployeeSearch());

    act(() => {
      result.current.handleSearchInputChange("Anna");
    });

    expect(result.current.search).toBe("");

    act(() => {
      vi.advanceTimersByTime(SEARCH_DEBOUNCE_DELAY - 1);
    });

    expect(result.current.search).toBe("");

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(result.current.search).toBe("Anna");
  });

  it("удаляет пробелы в начале и конце поискового запроса", () => {
    const { result } = renderHook(() => useEmployeeSearch());

    act(() => {
      result.current.handleSearchInputChange("  Anna Ivanova  ");
    });

    act(() => {
      vi.advanceTimersByTime(SEARCH_DEBOUNCE_DELAY);
    });

    expect(result.current.searchInput).toBe("  Anna Ivanova  ");
    expect(result.current.search).toBe("Anna Ivanova");
  });

  it("отменяет предыдущий таймер при быстром вводе", () => {
    const { result } = renderHook(() => useEmployeeSearch());

    act(() => {
      result.current.handleSearchInputChange("An");
      vi.advanceTimersByTime(SEARCH_DEBOUNCE_DELAY - 50);
    });

    act(() => {
      result.current.handleSearchInputChange("Anna");
    });

    act(() => {
      vi.advanceTimersByTime(SEARCH_DEBOUNCE_DELAY - 1);
    });

    expect(result.current.search).toBe("");

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(result.current.search).toBe("Anna");
  });
});
