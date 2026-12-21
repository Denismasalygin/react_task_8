import { expect, test } from "@playwright/test";
import { api, loginFixture } from "./auth";

test("catalogs allow employees to read and only administrators to manage entries", async ({
  browser,
  page,
}) => {
  await loginFixture(page);
  const admin = await browser.newPage();
  try {
    await loginFixture(admin, "e2e-admin@example.test");
    const categoryResponse = await admin.request.get(api + "/reference/skills/categories");
    expect(categoryResponse.status()).toBe(200);
    const { categories } = await categoryResponse.json();
    for (const { path, entity, fields } of [
      { path: "departments", entity: "department", fields: {} },
      { path: "positions", entity: "position", fields: {} },
      { path: "skills", entity: "skill", fields: { category_id: categories[0].id } },
      { path: "languages", entity: "language", fields: { native_name: "Test", iso2: "zz" } },
    ]) {
      const url = api + "/reference/" + path;
      expect((await page.request.get(url)).status()).toBe(200);
      const data = { name: "Test catalog entry", ...fields };
      expect((await page.request.post(url, { data })).status()).toBe(403);
      const added = await admin.request.post(url, { data });
      expect(added.status()).toBe(201);
      const item = url + "/" + (await added.json())[entity].id;
      expect((await page.request.patch(item, { data: { name: "Denied" } })).status()).toBe(403);
      expect((await page.request.delete(item)).status()).toBe(403);
      const updated = await admin.request.patch(item, { data: { name: "Updated catalog entry" } });
      expect(updated.status()).toBe(200);
      expect((await updated.json())[entity].name).toBe("Updated catalog entry");
      expect((await admin.request.delete(item)).status()).toBe(204);
    }
  } finally {
    await admin.close();
  }
});

test("CV projects use catalog entries and move the sorting indicator between columns", async ({
  browser,
  page,
}) => {
  await loginFixture(page);
  const admin = await browser.newPage();
  try {
    await loginFixture(admin, "e2e-admin@example.test");
    const cvResponse = await page.request.post(api + "/cvs", {
      data: { name: "Project sort fixture" },
    });
    expect(cvResponse.status()).toBe(201);
    const { cv } = await cvResponse.json();
    const projectsPath = "/cvs/" + cv.id + "/projects";

    for (const [name, domain, start_date] of [
      ["Zulu project", "Alpha domain", "2024-01-01"],
      ["Alpha project", "Zulu domain", "2023-01-01"],
    ]) {
      const data = { name, domain, start_date, description: "Test project" };
      expect((await page.request.post(api + "/projects", { data })).status()).toBe(403);
      const created = await admin.request.post(api + "/projects", { data });
      expect(created.status()).toBe(201);
      const { project } = await created.json();
      expect(
        (await page.request.post(api + projectsPath, { data: { projectId: project.id } })).status(),
      ).toBe(201);
    }

    await page.goto("/en" + projectsPath);
    const rows = page.getByRole("button", { name: /^(Alpha|Zulu) project$/ });
    await expect(rows).toHaveCount(2);
    const originalOrder = await rows.allTextContents();
    await expect(page.getByRole("button", { pressed: true })).toHaveCount(0);

    const name = page.getByRole("button", { name: /^Name(?:$|:)/ });
    const domain = page.getByRole("button", { name: /^Domain(?:$|:)/ });
    await name.click();
    await expect(name).toHaveAccessibleName("Name: ascending");
    await expect(rows).toHaveText(["Alpha project", "Zulu project"]);
    await name.click();
    await expect(name).toHaveAccessibleName("Name: descending");
    await name.click();
    await expect(name).toHaveAttribute("aria-pressed", "false");
    await expect(rows).toHaveText(originalOrder);

    await name.click();
    await domain.click();
    await expect(name).toHaveAttribute("aria-pressed", "false");
    await expect(domain).toHaveAccessibleName("Domain: ascending");
    await expect(rows).toHaveText(["Zulu project", "Alpha project"]);
    await page.getByRole("button", { name: "Start Date", exact: true }).click();
    await expect(rows).toHaveText(["Alpha project", "Zulu project"]);
    await page.getByRole("button", { name: "End Date", exact: true }).click();
    await expect(page.getByRole("button", { name: "End Date: ascending" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  } finally {
    await admin.close();
  }
});
