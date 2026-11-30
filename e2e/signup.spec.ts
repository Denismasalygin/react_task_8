import { test, expect } from "@playwright/test";

test("user can sign up successfully", async ({ page }) => {
  const email = `test-${Date.now()}@example.com`;

  await page.goto("/auth/signup");

  await page.getByLabel("Email").fill(email);
  await page.locator('input[name="password"]').fill("password123");

  await page.getByRole("button", { name: "Зарегистрироваться" }).click();

  await expect(page).toHaveURL("/");
});

test("user cannot sign up with an existing email", async ({ page }) => {
  const email = `duplicate-${Date.now()}@example.com`;
  const password = "password123";

  await page.goto("/auth/signup");

  await page.getByLabel("Email").fill(email);
  await page.locator('input[name="password"]').fill(password);

  await page.getByRole("button", { name: "Зарегистрироваться" }).click();

  await expect(page).toHaveURL("/");

  await page.getByRole("button", { name: /выйти|выход/i }).click();

  await page.goto("/auth/signup");

  await page.getByLabel("Email").fill(email);
  await page.locator('input[name="password"]').fill(password);

  await page.getByRole("button", { name: "Зарегистрироваться" }).click();

  await expect(
    page.getByRole("alert").filter({ hasText: "Этот email уже используется" }),
  ).toBeVisible();
});
