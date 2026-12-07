import { test, expect } from "@playwright/test";

test("employees page opens in Russian", async ({ page }) => {
  await page.goto("/ru/employees");

  await expect(page.getByRole("heading", { name: "Сотрудники" })).toBeVisible();
});

test("dark theme persists after page reload", async ({ page }) => {
  await page.goto("/ru/employees");

  const themeSwitch = page.getByRole("switch", {
    name: "Тёмная тема",
  });

  await expect(themeSwitch).not.toBeChecked();

  await themeSwitch.click();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await expect(themeSwitch).toBeChecked();

  await page.reload();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await expect(themeSwitch).toBeChecked();
});

test("dark theme persists after changing language", async ({ page }) => {
  await page.goto("/ru/employees");

  await page
    .getByRole("switch", {
      name: "Тёмная тема",
    })
    .click();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page
    .getByRole("button", {
      name: "Язык: Русский",
    })
    .click();

  await expect(page).toHaveURL(/\/en\/employees$/);

  await expect(page.getByRole("heading", { name: "Employees" })).toBeVisible();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
