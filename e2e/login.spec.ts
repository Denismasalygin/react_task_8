import { test, expect } from "@playwright/test";
import { api, loginFixture, signup, logout, password } from "./auth";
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

test("signed-in users skip both guest forms while session detection is pending", async ({
  page,
}) => {
  await loginFixture(page);
  for (const route of ["login", "signup"]) {
    let release!: () => void;
    const pending = new Promise<void>((resolve) => {
      release = resolve;
    });
    const matcher = api + "/auth/me";
    await page.route(matcher, async (request) => {
      await pending;
      await request.continue();
    });
    const sessionCheck = page.waitForRequest(matcher);
    try {
      await page.goto("/ru/auth/" + route);
      await sessionCheck;
      await expect(page.locator('input[name="password"]')).toHaveCount(0);
    } finally {
      release();
    }
    await expect(page).toHaveURL("/ru/employees");
    await page.unroute(matcher);
  }
});

test("password recovery changes the password and accepts the reset link only once", async ({
  request,
}) => {
  const email = `recovery-${crypto.randomUUID()}@example.com`;
  const created = await request.post(api + "/auth/signup", { data: { email, password } });
  expect(created.status()).toBe(201);

  const recovery = await request.post(api + "/auth/forgot-password", {
    data: { email, locale: "en" },
  });
  expect(recovery.status()).toBe(200);
  const { resetUrl } = await recovery.json();
  const url = new URL(resetUrl);
  const token = url.searchParams.get("token");
  expect(url.pathname).toBe("/en/auth/reset-password");
  expect(token).toBeTruthy();

  const newPassword = "recovered-password";
  const reset = () => request.post(api + "/auth/reset-password", { data: { token, newPassword } });
  expect((await reset()).status()).toBe(200);
  expect((await reset()).status()).toBe(400);

  const login = (value: string) =>
    request.post(api + "/auth/login", { data: { email, password: value } });
  expect((await login(password)).status()).toBe(401);
  expect((await login(newPassword)).status()).toBe(200);
});
