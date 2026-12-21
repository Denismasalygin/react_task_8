import { test, expect } from "@playwright/test";
import { loginFixture } from "../../e2e/auth";
import { performSwipe } from "./helpers/performSwipe";
import { cancelTouch } from "./helpers/cancelTouch";

test.describe("Mobile navigation", () => {
  test.use({
    viewport: {
      width: 390,
      height: 844,
    },
    isMobile: true,
    hasTouch: true,
  });

  test.beforeEach(async ({ page }) => {
    await loginFixture(page);
    await page.goto("/ru/employees");
  });

  test("displays navigation at the bottom of the screen", async ({ page }) => {
    const navigation = page.getByRole("navigation");

    await expect(navigation).toBeVisible();

    await expect(navigation.getByRole("link")).toHaveCount(3);

    const box = await navigation.boundingBox();
    const viewport = page.viewportSize();

    expect(box).not.toBeNull();
    expect(viewport).not.toBeNull();

    expect(box!.y).toBeGreaterThan(viewport!.height / 2);
  });

  test("navigates to skills when a navigation item is clicked", async ({ page }) => {
    const navigation = page.getByRole("navigation");

    await navigation.getByRole("link", { name: "Навыки" }).click();

    await expect(page).toHaveURL(/\/ru\/skills$/);

    await expect(navigation.getByRole("link", { name: "Навыки" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("navigates to the next page when swiping left", async ({ page }) => {
    const heading = page.getByRole("heading", { name: "Сотрудники" });

    await expect(heading).toBeVisible();

    const headingBox = await heading.boundingBox();
    const viewport = page.viewportSize();

    if (!headingBox || !viewport) {
      throw new Error("Cannot determine heading or viewport dimensions");
    }

    // Начинаем жест в области заголовка, вне прокручиваемой таблицы.
    const start = {
      x: Math.round(viewport.width * 0.65),
      y: Math.round(headingBox.y + headingBox.height / 2),
    };

    const end = {
      x: start.x - 130,
      y: start.y,
    };

    await performSwipe(page, start, end);

    await expect(page).toHaveURL(/\/ru\/skills$/);
  });

  test("navigates to the previous page when swiping right", async ({ page }) => {
    await page.goto("/ru/skills");

    const main = page.getByRole("heading", { level: 1 });
    await expect(main).toBeVisible();
    const box = await main.boundingBox();

    if (!box) {
      throw new Error("Main element has no bounding box");
    }

    const centerX = box.x + box.width / 2;
    const centerY = box.y + box.height / 2;

    const start = {
      x: centerX - 70,
      y: centerY,
    };

    const end = {
      x: centerX + 70,
      y: centerY,
    };

    await performSwipe(page, start, end);

    await expect(page).toHaveURL(/\/ru\/employees$/);
  });

  test("ignores a swipe shorter than the threshold", async ({ page }) => {
    await performSwipe(page, { x: 300, y: 400 }, { x: 250, y: 400 });

    await expect(page).toHaveURL(/\/ru\/employees$/);
  });

  test("ignores a predominantly vertical swipe", async ({ page }) => {
    await performSwipe(page, { x: 300, y: 300 }, { x: 190, y: 410 });

    await expect(page).toHaveURL(/\/ru\/employees$/);
  });

  test("ignores a swipe starting at the screen edge", async ({ page }) => {
    await page.goto("/ru/skills");

    await performSwipe(page, { x: 10, y: 400 }, { x: 150, y: 400 });

    await expect(page).toHaveURL(/\/ru\/skills$/);
  });

  test("does not navigate when a touch gesture is cancelled", async ({ page }) => {
    await cancelTouch(page, { x: 300, y: 400 });

    await expect(page).toHaveURL(/\/ru\/employees$/);
  });
});
