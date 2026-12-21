import { test, expect } from "@playwright/test";
import { loginFixture } from "../../e2e/auth";

test.beforeEach(async ({ page }) => {
  await loginFixture(page);
});

test("employees page opens in Russian", async ({ page }) => {
  await page.goto("/ru/employees");

  await expect(page.getByRole("heading", { name: "Сотрудники" })).toBeVisible();
});

test("settings preserve the chosen theme and language", async ({ page }) => {
  await page.goto("/ru/users/e2e-employee-50/profile");
  await page.getByRole("link", { name: "Настройки", exact: true }).click();
  await expect(page).toHaveURL(/\/ru\/settings$/);

  await page.getByRole("combobox", { name: "Оформление" }).click();
  await page.getByRole("option", { name: "Тёмная" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.getByRole("combobox", { name: "Язык" }).click();
  await page.getByRole("option", { name: "Английский" }).click();
  await expect(page).toHaveURL(/\/en\/settings$/);
  await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();

  await page.reload();
  await expect(page.getByRole("combobox", { name: "Appearance" })).toHaveText("Dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.goto("/settings");
  await expect(page).toHaveURL(/\/en\/settings$/);
});

test("device appearance follows the system while the page is open", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en/settings");

  await expect(page.getByRole("combobox", { name: "Appearance" })).toHaveText("Device settings");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.getByRole("combobox", { name: "Appearance" }).click();
  await page.getByRole("option", { name: "Light" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
