import { test, expect, type Page } from "@playwright/test";

const EMPLOYEE_EMAIL = "employee.050@example.com";
const EMPLOYEE_PASSWORD = "Employee123!";

async function loginAsEmployee(page: Page): Promise<void> {
  await page.goto("/ru/auth/login");

  await page.getByLabel("Электронная почта").fill(EMPLOYEE_EMAIL);
  await page.locator('input[name="password"]').fill(EMPLOYEE_PASSWORD);

  await page.getByRole("button", { name: "ВОЙТИ" }).click();

  await expect(page).not.toHaveURL(/\/auth\/login$/);
}

test.describe("Таблица сотрудников", () => {
  test("поиск находит сотрудника по email", async ({ page }) => {
    await loginAsEmployee(page);
    await page.goto("/ru/employees");

    await expect(page.getByRole("heading", { name: "Сотрудники" })).toBeVisible();

    const searchInput = page.getByRole("textbox").first();

    await searchInput.fill(EMPLOYEE_EMAIL);

    const employeeRow = page.getByRole("row").filter({ hasText: EMPLOYEE_EMAIL });

    await expect(employeeRow).toHaveCount(1, {
      timeout: 15000,
    });

    // Проверяем, что поиск не находит несуществующего сотрудника.
    await searchInput.fill("unknown-user-987654@example.com");

    await expect(employeeRow).toHaveCount(0, {
      timeout: 15000,
    });
  });

  test("сортировка по имени работает по возрастанию и убыванию", async ({ page }) => {
    await loginAsEmployee(page);
    await page.goto("/ru/employees");

    const sortLabel = page.locator('[data-sort-field="first_name"]');

    await expect(sortLabel).toBeVisible();

    const waitForSortResponse = (order: "asc" | "desc") =>
      page.waitForResponse((response) => {
        const url = new URL(response.url());

        return (
          response.request().method() === "GET" &&
          url.pathname.endsWith("/api/users") &&
          url.searchParams.get("sortBy") === "first_name" &&
          url.searchParams.get("order") === order
        );
      });

    const ascendingResponsePromise = waitForSortResponse("asc");

    await sortLabel.click();

    const ascendingResponse = await ascendingResponsePromise;
    expect(ascendingResponse.ok()).toBe(true);

    const ascendingData = (await ascendingResponse.json()) as {
      users: Array<{
        profile?: {
          first_name?: string | null;
        } | null;
      }>;
    };

    const ascendingNames = ascendingData.users
      .map((user) => user.profile?.first_name?.trim() ?? "")
      .filter(Boolean);

    expect(ascendingNames.length).toBeGreaterThan(1);

    for (let index = 1; index < ascendingNames.length; index++) {
      expect(ascendingNames[index - 1] <= ascendingNames[index]).toBe(true);
    }

    const descendingResponsePromise = waitForSortResponse("desc");

    await sortLabel.click();

    const descendingResponse = await descendingResponsePromise;
    expect(descendingResponse.ok()).toBe(true);

    const descendingData = (await descendingResponse.json()) as {
      users: Array<{
        profile?: {
          first_name?: string | null;
        } | null;
      }>;
    };

    const descendingNames = descendingData.users
      .map((user) => user.profile?.first_name?.trim() ?? "")
      .filter(Boolean);

    expect(descendingNames.length).toBeGreaterThan(1);

    for (let index = 1; index < descendingNames.length; index++) {
      expect(descendingNames[index - 1] >= descendingNames[index]).toBe(true);
    }
  });

  test("переход на следующую страницу загружает других сотрудников", async ({ page }) => {
    await loginAsEmployee(page);

    const firstPageResponsePromise = page.waitForResponse((response) => {
      const url = new URL(response.url());

      return (
        response.request().method() === "GET" &&
        url.pathname.endsWith("/api/users") &&
        url.searchParams.get("page") === "1"
      );
    });

    await page.goto("/ru/employees");

    const firstPageResponse = await firstPageResponsePromise;
    expect(firstPageResponse.ok()).toBe(true);

    const firstPageData = await firstPageResponse.json();

    expect(firstPageData.pagination.total).toBeGreaterThan(firstPageData.pagination.limit);

    const getVisibleEmails = () =>
      page
        .getByRole("table")
        .locator("tbody tr")
        .evaluateAll((rows) =>
          rows
            .map((row) => row.querySelectorAll("td")[3]?.textContent?.trim())
            .filter((email): email is string => Boolean(email)),
        );

    const firstPageEmails = await getVisibleEmails();

    expect(firstPageEmails.length).toBeGreaterThan(0);

    const nextPageButton = page.locator(".MuiTablePagination-actions button").last();

    await expect(nextPageButton).toBeEnabled();

    const secondPageResponsePromise = page.waitForResponse((response) => {
      const url = new URL(response.url());

      return (
        response.request().method() === "GET" &&
        url.pathname.endsWith("/api/users") &&
        url.searchParams.get("page") === "2"
      );
    });

    await nextPageButton.click();

    const secondPageResponse = await secondPageResponsePromise;
    expect(secondPageResponse.ok()).toBe(true);

    const secondPageData = await secondPageResponse.json();

    expect(secondPageData.pagination.page).toBe(2);

    const secondPageEmails = secondPageData.users.map((user: { email: string }) => user.email);

    expect(secondPageEmails).not.toEqual(firstPageEmails);

    await expect.poll(getVisibleEmails).toEqual(secondPageEmails);
  });

  test("обычный сотрудник не видит добавление и удаление сотрудников", async ({ page }) => {
    await loginAsEmployee(page);
    await page.goto("/ru/employees");

    // Кнопка добавления доступна только администратору.
    await expect(page.getByTestId("employee-add-button")).toHaveCount(0);

    // Находим собственную запись сотрудника.
    const searchInput = page.getByRole("textbox").first();

    await searchInput.fill(EMPLOYEE_EMAIL);

    const ownRow = page.getByRole("row").filter({ hasText: EMPLOYEE_EMAIL });

    await expect(ownRow).toBeVisible();

    // Открываем меню действий своей записи.
    await ownRow.getByRole("button").click();

    const menu = page.getByRole("menu");

    await expect(menu).toBeVisible();

    await expect(menu.getByRole("menuitem", { name: "Удалить", exact: true })).toHaveCount(0);
    await expect(menu.getByRole("menuitem", { name: "Просмотреть сотрудника" })).toBeVisible();
  });
});

test("поиск по имени и фамилии фильтрует весь список до пагинации", async ({ page }) => {
  await loginAsEmployee(page);
  const response = await page.request.get("http://localhost:3001/api/users", {
    params: { search: "Tester   Employee 50", page: 1, limit: 1 },
  });
  expect(response.status()).toBe(200);
  const { users, pagination } = await response.json();
  expect(pagination.total).toBe(1);
  expect(users[0].email).toBe(EMPLOYEE_EMAIL);

  await page.getByRole("textbox").first().fill("Employee 50 Tester");
  await expect(page.getByRole("row").filter({ hasText: EMPLOYEE_EMAIL })).toBeVisible();
  await expect(page.getByRole("row").filter({ hasText: "employee.051@example.com" })).toHaveCount(
    0,
  );
});
