import { test, expect } from "@playwright/test";
import { loginFixture } from "../../e2e/auth";

test.describe("Адаптивность таблицы сотрудников", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });

  test("таблица прокручивается горизонтально внутри своего контейнера", async ({ page }) => {
    await loginFixture(page);
    await page.goto("/ru/employees");

    const table = page.getByRole("table");
    const tableContainer = page.getByTestId("employees-table-container");

    await expect(table).toBeVisible();
    await expect(tableContainer).toBeVisible();

    const dimensions = await tableContainer.evaluate((element) => {
      const tableElement = element.querySelector("table");

      return {
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
        tableWidth: tableElement?.getBoundingClientRect().width ?? 0,
      };
    });

    expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
    expect(dimensions.tableWidth).toBeGreaterThan(dimensions.clientWidth);

    await tableContainer.evaluate((element) => {
      element.scrollLeft = element.scrollWidth;
    });

    const scrollPosition = await tableContainer.evaluate((element) => element.scrollLeft);

    expect(scrollPosition).toBeGreaterThan(0);

    const pageDimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));

    expect(pageDimensions.scrollWidth).toBeLessThanOrEqual(pageDimensions.clientWidth);
  });
});
