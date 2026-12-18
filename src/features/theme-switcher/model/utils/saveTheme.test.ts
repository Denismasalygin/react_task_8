import { beforeEach, describe, expect, it, vi } from "vitest";

import { saveTheme } from "./saveTheme";
import { Theme } from "../theme.types";
import { THEME_STORAGE_KEY } from "../constants";

describe("saveTheme", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("saves dark theme to localStorage", () => {
    saveTheme(Theme.Dark);

    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe(Theme.Dark);
  });

  it("saves light theme to localStorage", () => {
    saveTheme(Theme.Light);

    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe(Theme.Light);
  });

  it("does not throw when localStorage is unavailable", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    expect(() => saveTheme(Theme.Dark)).not.toThrow();
  });
});
