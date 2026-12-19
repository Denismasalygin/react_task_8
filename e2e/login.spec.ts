import { test, expect } from "@playwright/test";
import { signup, logout, password } from "./auth";
for (const valid of [true, false]) {
  test(
    valid ? "user can log in successfully" : "user sees an error with invalid password",
    async ({ page }) => {
      const email = `login-${crypto.randomUUID()}@example.com`;
      await signup(page, email);
      await logout(page, email);
      await page.locator('input[name="email"]').fill(email);
      await page.locator('input[name="password"]').fill(valid ? password : "wrongpassword");
      await page.getByRole("button", { name: "Войти", exact: true }).click();
      if (valid) await expect(page).toHaveURL("/ru/employees");
      else
        await expect(
          page.getByRole("alert").filter({ hasText: "Неверный email или пароль" }),
        ).toBeVisible();
    },
  );
}
test("unauthenticated user is redirected to login", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL("/ru/auth/login");
});
