import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Proficiency } from "./languages.types";
import { INITIAL_LANGUAGES_MOCK } from "./languages.mock";
import { useLanguagesSection } from "./useLanguagesSection";

describe("useLanguagesSection", () => {
  it("initializes with mock languages", () => {
    const { result } = renderHook(() => useLanguagesSection(true));

    expect(result.current.languages).toEqual(INITIAL_LANGUAGES_MOCK);
    expect(result.current.modalOpen).toBe(false);
    expect(result.current.deleteMode).toBe(false);
  });

  it("opens the add modal and resets its fields", () => {
    const { result } = renderHook(() => useLanguagesSection(true));

    act(() => {
      result.current.setLanguageName("French");
      result.current.setProficiency(Proficiency.B2);
      result.current.openAddModal();
    });

    expect(result.current.modalOpen).toBe(true);
    expect(result.current.modalMode).toBe("add");
    expect(result.current.languageName).toBe("");
    expect(result.current.proficiency).toBe(Proficiency.A1);
  });

  it("adds a new language", () => {
    const randomUUID = vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue("new-language-id");

    const { result } = renderHook(() => useLanguagesSection(true));

    act(() => {
      result.current.openAddModal();
      result.current.setLanguageName("French");
      result.current.setProficiency(Proficiency.B2);
    });

    expect(result.current.canConfirm).toBe(true);

    act(() => {
      result.current.handleConfirm();
    });

    expect(result.current.languages).toContainEqual({
      id: "new-language-id",
      name: "French",
      proficiency: Proficiency.B2,
    });
    expect(result.current.modalOpen).toBe(false);

    randomUUID.mockRestore();
  });

  it("updates the proficiency of an existing language", () => {
    const { result } = renderHook(() => useLanguagesSection(true));

    act(() => {
      result.current.openUpdateModal(INITIAL_LANGUAGES_MOCK[1]);
    });

    expect(result.current.modalMode).toBe("update");
    expect(result.current.languageName).toBe("English");

    act(() => {
      result.current.setProficiency(Proficiency.C1);
    });

    expect(result.current.canConfirm).toBe(true);

    act(() => {
      result.current.handleConfirm();
    });

    expect(result.current.languages).toContainEqual({
      ...INITIAL_LANGUAGES_MOCK[1],
      proficiency: Proficiency.C1,
    });
    expect(result.current.modalOpen).toBe(false);
  });

  it("deletes selected languages", () => {
    const { result } = renderHook(() => useLanguagesSection(true));

    act(() => {
      result.current.toggleDeleteMode();
    });

    act(() => {
      result.current.toggleLanguageSelection("1");
    });

    act(() => {
      result.current.handleDelete();
    });

    expect(result.current.languages).toHaveLength(2);
    expect(result.current.languages.some((language) => language.id === "1")).toBe(false);
    expect(result.current.deleteMode).toBe(false);
    expect(result.current.selectedForDeletion).toEqual([]);
  });

  it("does not allow editing when the user is not authorized", () => {
    const { result } = renderHook(() => useLanguagesSection(false));

    act(() => {
      result.current.openAddModal();
      result.current.openUpdateModal(INITIAL_LANGUAGES_MOCK[0]);
      result.current.toggleDeleteMode();
    });

    expect(result.current.modalOpen).toBe(false);
    expect(result.current.deleteMode).toBe(false);
  });
});
