import { test, expect } from "@playwright/test";

test.describe("Страницы авторизации", () => {
  test("открывается страница входа", async ({ page }) => {
    const response = await page.goto("/ru/auth/login");

    expect(response?.status()).toBe(200);

    await expect(page.getByRole("heading", { name: "Вход", exact: true })).toBeVisible();

    await expect(page.getByLabel("Электронная почта")).toBeVisible();

    await expect(page.locator('input[name="password"]')).toBeVisible();

    await expect(page.getByRole("button", { name: "Войти", exact: true })).toBeVisible();
  });

  test("открывается страница восстановления пароля", async ({ page }) => {
    const response = await page.goto("/ru/auth/forgot-password");

    expect(response?.status()).toBe(200);

    await expect(
      page.getByRole("heading", {
        name: "Восстановление пароля",
      }),
    ).toBeVisible();

    await expect(page.getByLabel("Электронная почта")).toBeVisible();

    await expect(
      page.getByRole("button", {
        name: "Восстановить пароль",
      }),
    ).toBeVisible();
  });

  test("без токена сброса пароля отображается ошибка", async ({ page }) => {
    const response = await page.goto("/ru/auth/reset-password");

    expect(response?.status()).toBe(200);

    await expect(page.getByRole("heading", { name: "Новый пароль" })).toBeVisible();

    await expect(
      page.getByText("Ссылка для сброса пароля недействительна или отсутствует"),
    ).toBeVisible();
  });

  test("при неверных учётных данных пользователь остаётся на странице входа", async ({ page }) => {
    await page.goto("/ru/auth/login");

    await page.getByLabel("Электронная почта").fill("playwright-invalid-user@example.com");

    await page.locator('input[name="password"]').fill("WrongPassword123!");

    await page.getByRole("button", { name: "Войти", exact: true }).click();

    await expect(
      page.getByRole("alert").filter({
        hasText: "Неверный email или пароль",
      }),
    ).toBeVisible({
      timeout: 15000,
    });

    await expect(page).toHaveURL(/\/ru\/auth\/login$/);
  });
});
