import { expect, type Page } from "@playwright/test";
export const password = "password123";
export async function register(page: Page, email: string) {
  await page.goto("/ru/auth/signup");
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole("button", { name: "Создать аккаунт" }).click();
}
export async function signup(page: Page, email: string) {
  await register(page, email);
  await expect(page).toHaveURL("/ru/employees");
}
export async function logout(page: Page, email: string) {
  await page.getByRole("button", { name: email, exact: true }).click();
  await page.getByRole("button", { name: "Выйти из аккаунта" }).click();
  await expect(page).toHaveURL("/ru/auth/login");
}

export const api = "http://localhost:3001/api";

export async function loginFixture(page: Page, email = "employee.050@example.com") {
  const response = await page.request.post(api + "/auth/login", {
    data: { email, password: "Employee123!" },
  });
  expect(response.status()).toBe(200);
}
