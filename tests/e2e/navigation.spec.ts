import { test, expect } from "@playwright/test";
import { loginFixture } from "../../e2e/auth";

test.describe("Sidebar navigation", () => {
  test.beforeEach(async ({ page }) => {
    await loginFixture(page);
    await page.goto("/ru/employees");
  });

  test("marks employees as the active page", async ({ page }) => {
    const navigation = page.getByRole("navigation");

    await expect(navigation.getByRole("link", { name: "Сотрудники" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await expect(navigation.getByRole("link", { name: "Навыки" })).not.toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("navigates to skills and marks it as active", async ({ page }) => {
    const navigation = page.getByRole("navigation");

    await navigation.getByRole("link", { name: "Навыки" }).click();

    await expect(page).toHaveURL(/\/ru\/skills$/);

    await expect(navigation.getByRole("link", { name: "Навыки" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("navigates to languages and marks it as active", async ({ page }) => {
    const navigation = page.getByRole("navigation");

    await navigation.getByRole("link", { name: "Языки" }).click();

    await expect(page).toHaveURL(/\/ru\/languages$/);

    await expect(navigation.getByRole("link", { name: "Языки" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("navigates to resume and marks it as active", async ({ page }) => {
    const navigation = page.getByRole("navigation");

    await navigation.getByRole("link", { name: "Резюме" }).click();

    await expect(page).toHaveURL(/\/ru\/cvs$/);

    await expect(navigation.getByRole("link", { name: "Резюме" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
});
