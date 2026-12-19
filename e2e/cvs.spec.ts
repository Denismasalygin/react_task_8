import { test, expect } from "@playwright/test";
import { signup } from "./auth";
test("CV preview displays the saved language without visiting other tabs", async ({ page }) => {
  await signup(page, `cv-${crypto.randomUUID()}@example.com`);
  await page.goto("/en/cvs");
  await page.getByRole("button", { name: "Create", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel(/^Name/).fill("QA Engineer");
  await dialog.getByRole("button", { name: "Create", exact: true }).click();
  await page.getByText("QA Engineer", { exact: true }).click();
  await expect(page).toHaveURL(/\/en\/cvs\/[^/]+\/details$/);
  const cvId = new URL(page.url()).pathname.split("/")[3];
  const response = await page.request.post(`http://localhost:3001/api/cvs/${cvId}/languages`, {
    data: { name: "Polish", proficiency: "B2" },
  });
  expect(response.ok()).toBe(true);
  await page.reload();
  await page.getByRole("button", { name: "Preview", exact: true }).click();
  await expect(page.getByText("Polish", { exact: true })).toBeVisible();
  await expect(page.getByText("B2", { exact: true })).toBeVisible();
});
