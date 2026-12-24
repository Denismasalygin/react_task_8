import { test, expect } from "@playwright/test";
import { signup, register, logout } from "./auth";
test("user can sign up successfully", async ({ page }) => {
  await signup(page, `signup-${crypto.randomUUID()}@example.com`);
});
test("user cannot sign up with an existing email", async ({ page }) => {
  const email = `duplicate-${crypto.randomUUID()}@example.com`;
  await signup(page, email);
  await logout(page, email);
  await register(page, email);
  await expect(
    page.getByRole("alert").filter({ hasText: "Этот email уже используется" }),
  ).toBeVisible();
});
