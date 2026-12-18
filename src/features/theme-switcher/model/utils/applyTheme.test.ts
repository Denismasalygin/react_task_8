import { beforeEach, describe, expect, it } from "vitest";

import { applyTheme } from "./applyTheme";
import { Theme } from "../theme.types";

describe("applyTheme", () => {
  beforeEach(() => {
    delete document.documentElement.dataset.theme;
  });

  it("applies dark theme to the HTML element", () => {
    applyTheme(Theme.Dark);

    expect(document.documentElement.dataset.theme).toBe(Theme.Dark);
  });

  it("applies light theme to the HTML element", () => {
    applyTheme(Theme.Light);

    expect(document.documentElement.dataset.theme).toBe(Theme.Light);
  });
});
