import { test, expect, type Page } from "@playwright/test";

const EMPLOYEE_EMAIL = "employee.050@example.com";
const EMPLOYEE_PASSWORD = "Employee123!";

async function getAuthStatus(page: Page): Promise<number> {
  return page.evaluate(async () => {
    const response = await fetch("http://localhost:3001/api/auth/me", { credentials: "include" });

    return response.status;
  });
}

test.describe("Авторизация сотрудника", () => {
  test("успешный вход и сохранение сессии после перезагрузки", async ({ page }) => {
    await page.goto("/ru/auth/login");

    await page.getByLabel("Электронная почта").fill(EMPLOYEE_EMAIL);

    await page.locator('input[name="password"]').fill(EMPLOYEE_PASSWORD);

    await page.getByRole("button", { name: "ВОЙТИ" }).click();

    // Проверяем переход со страницы входа.
    await expect(page).not.toHaveURL(/\/auth\/login$/);

    // Проверяем, что сервер распознаёт авторизованного пользователя.
    await expect.poll(() => getAuthStatus(page)).toBe(200);

    // Перезагружаем страницу.
    await page.reload();

    // Проверяем, что пользователь остался авторизованным.
    await expect(page).not.toHaveURL(/\/auth\/login$/);
    await expect.poll(() => getAuthStatus(page)).toBe(200);
  });
});
