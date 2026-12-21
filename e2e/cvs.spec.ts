import { createRequire } from "node:module";
import { resolve } from "node:path";
import { test, expect } from "@playwright/test";
import { api, loginFixture, signup } from "./auth";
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
  const response = await page.request.post(`http://localhost:3001/api/cvs/languages/${cvId}`, {
    data: { languageId: "e2e-polish", proficiency: "B2" },
  });
  expect(response.ok()).toBe(true);
  await page.reload();
  await page.getByRole("link", { name: "Preview", exact: true }).click();
  await expect(page.getByText("Polish", { exact: true })).toBeVisible();
  await expect(page.getByText("B2", { exact: true })).toBeVisible();
  await page.evaluate(() => {
    window.print = () => document.documentElement.setAttribute("data-print-called", "true");
  });
  const button = page.getByRole("button", { name: "Export PDF", exact: true });
  await expect(button).toHaveCount(1);
  await expect(page.getByRole("button", { name: "Print", exact: true })).toHaveCount(0);
  await button.click();
  await expect(page.locator("html")).toHaveAttribute("data-print-called", "true");
});

test("long CVs export as multi-page A4 PDFs", async ({ page }) => {
  await loginFixture(page);
  const created = await page.request.post(api + "/cvs", {
    data: {
      name: "PDF pagination fixture",
      description: Array.from({ length: 600 }, (_, i) => `Experience entry ${i + 1}.`).join("\n"),
    },
  });
  expect(created.status()).toBe(201);
  const { cv } = await created.json();
  const response = await page.request.get(api + "/cvs/pdf/" + cv.id);
  expect(response.status()).toBe(200);
  const requireBackend = createRequire(resolve("backend/package.json"));
  const { PDFDocument } = requireBackend(
    "pdf-lib",
  ) as typeof import("../backend/node_modules/pdf-lib");
  const document = await PDFDocument.load(await response.body());
  expect(document.getPageCount()).toBeGreaterThan(1);
  for (const pdfPage of document.getPages()) {
    expect(pdfPage.getWidth()).toBeCloseTo(595.28, 1);
    expect(pdfPage.getHeight()).toBeCloseTo(841.89, 1);
  }
});
