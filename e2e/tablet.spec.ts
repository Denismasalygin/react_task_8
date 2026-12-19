import { test, expect } from "@playwright/test";
import { signup } from "./auth";

test("tablet navigation keeps CVs accessible and adapts to a phone", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await signup(page, `tablet-${crypto.randomUUID()}@example.com`);
  await page.goto("/en/employees");
  await expect(page.getByRole("columnheader", { name: "First name" })).toBeVisible();
  await expect(page.getByRole("columnheader", { name: "Email" })).toHaveCount(0);
  await expect(page.locator("aside nav").getByRole("link")).toHaveCount(3);
  await page.getByRole("button", { name: "Expand menu" }).click();
  await page.getByRole("link", { name: "CVs", exact: true }).click();
  await expect(page).toHaveURL("/en/cvs");
  await page.setViewportSize({ width: 320, height: 700 });
  await expect(page.getByRole("button", { name: "Create", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
