import { test, expect } from "@playwright/test";

test("user can log in successfully", async ({ page }) => {
  const email = `login-${Date.now()}@example.com`;
  const password = "password123";

  await page.goto("/auth/signup");

  await page.getByLabel("Email").fill(email);
  await page.locator('input[name="password"]').fill(password);

  await page.getByRole("button", { name: "Зарегистрироваться" }).click();

  await expect(page).toHaveURL("/");

  await page.getByRole("button", { name: /выйти|выход/i }).click();

  await page.goto("/auth/login");

  await page.getByLabel("Email").fill(email);
  await page.locator('input[name="password"]').fill(password);

  await page.getByRole("button", { name: "Войти" }).click();

  await expect(page).toHaveURL("/");
});

test("user sees an error with invalid password", async ({ page }) => {
  const email = `error-${Date.now()}@example.com`;

  await page.goto("/auth/signup");

  await page.getByLabel("Email").fill(email);
  await page.locator('input[name="password"]').fill("password123");

  await page.getByRole("button", { name: "Зарегистрироваться" }).click();

  await expect(page).toHaveURL("/");

  await page.getByRole("button", { name: /выйти|выход/i }).click();

  await page.goto("/auth/login");

  await page.getByLabel("Email").fill(email);
  await page.locator('input[name="password"]').fill("wrongpassword");

  await page.getByRole("button", { name: "Войти" }).click();

  await expect(
    page.getByRole("alert").filter({ hasText: "Неверный email или пароль" }),
  ).toBeVisible();
});

test("unauthenticated user is redirected to login", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveURL("/auth/login");
});
