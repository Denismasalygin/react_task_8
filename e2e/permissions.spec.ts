import { expect, test } from "@playwright/test";
import { api, loginFixture } from "./auth";

test("employees can read another profile and admins can edit it without changing its avatar", async ({
  browser,
  page,
}) => {
  const profile = "/en/users/e2e-employee-51";
  await loginFixture(page);
  await page.goto(profile + "/profile");
  await expect(page.getByRole("textbox", { name: "First name" })).not.toBeEditable();
  await expect(page.getByRole("button", { name: "Update" })).toHaveCount(0);
  await page.getByRole("tab", { name: "Skills" }).click();
  await expect(page).toHaveURL(profile + "/skills");
  await expect(page.getByRole("button", { name: "Add skill" })).toHaveCount(0);
  await page.goto(profile + "/languages");
  await expect(page.getByRole("tab", { name: "Languages" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  expect(
    (
      await page.request.patch(api + "/users/e2e-employee-51", { data: { first_name: "Denied" } })
    ).status(),
  ).toBe(403);

  const admin = await browser.newPage();
  try {
    await loginFixture(admin, "e2e-admin@example.test");
    await admin.goto(profile + "/profile");
    const name = admin.getByRole("textbox", { name: "First name" });
    await expect(name).toBeEditable();
    await expect(admin.locator('input[type="file"]')).toHaveCount(0);
    await name.fill("Updated");
    await admin.getByRole("button", { name: "Update" }).click();
    await expect(admin.getByRole("button", { name: "Update" })).toBeDisabled();
    await page.goto(profile + "/profile");
    await expect(page.getByRole("textbox", { name: "First name" })).toHaveValue("Updated");
  } finally {
    await admin.close();
  }
});

test("CV lists, read-only views, administration and PDF respect the owner", async ({
  browser,
  page,
}) => {
  await loginFixture(page, "employee.052@example.com");
  const owner = await browser.newPage();
  const admin = await browser.newPage();
  try {
    await loginFixture(owner, "employee.053@example.com");
    await loginFixture(admin, "e2e-admin@example.test");

    const created = await owner.request.post(api + "/cvs", {
      data: { name: "Foreign CV fixture" },
    });
    expect(created.status()).toBe(201);
    const { cv } = await created.json();
    const path = "/cvs/" + cv.id;
    await page.goto("/en/cvs");
    const row = page.getByRole("row").filter({ hasText: "Foreign CV fixture" });
    await expect(row.getByText("Employee 53 Tester")).toBeVisible();
    await expect(row.getByRole("button")).toHaveCount(0);

    await page.goto("/en/users/e2e-employee-53/cvs");
    await expect(page.getByText("Foreign CV fixture", { exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Create", exact: true })).toHaveCount(0);
    await page.getByText("Foreign CV fixture", { exact: true }).click();
    await expect(page.getByRole("textbox", { name: "Name", exact: true })).not.toBeEditable();
    expect((await page.request.patch(api + path, { data: { name: "Denied" } })).status()).toBe(403);
    expect((await page.request.delete(api + path)).status()).toBe(403);
    expect(
      (
        await page.request.post(api + "/cvs/skills/" + cv.id, { data: { skillId: "e2e-js" } })
      ).status(),
    ).toBe(403);
    const pdf = await page.request.get(api + "/cvs/pdf/" + cv.id);
    expect(pdf.status()).toBe(200);
    expect(pdf.headers()["content-type"]).toContain("application/pdf");
    expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");

    await admin.goto("/en" + path + "/details");
    await expect(admin.getByRole("textbox", { name: "Name", exact: true })).toBeEditable();
    await admin.getByRole("textbox", { name: "Name", exact: true }).fill("Reviewed CV");
    await admin.getByRole("button", { name: "Update", exact: true }).click();
    await expect(admin.getByRole("button", { name: "Update", exact: true })).toBeDisabled();
    await page.reload();
    await expect(page.getByRole("textbox", { name: "Name", exact: true })).toHaveValue(
      "Reviewed CV",
    );
    expect((await admin.request.post(api + "/cvs", { data: { name: "Admin CV" } })).status()).toBe(
      403,
    );
    expect((await admin.request.delete(api + path)).status()).toBe(200);
    expect((await page.request.get(api + path)).status()).toBe(404);
  } finally {
    await owner.close();
    await admin.close();
  }
});

test("the API rejects concurrent duplicate assignments and conflicting edits", async ({ page }) => {
  await loginFixture(page, "employee.049@example.com");
  const created = await page.request.post(api + "/cvs", { data: { name: "Duplicates fixture" } });
  expect(created.status()).toBe(201);
  const { cv } = await created.json();
  for (const { path, list, entity, first, second } of [
    {
      path: "/profile/skills",
      list: "skills",
      entity: "profile",
      first: { skillId: "e2e-js", mastery: "Expert" },
      second: { skillId: "e2e-css", mastery: "Advanced" },
    },
    {
      path: "/profile/languages",
      list: "languages",
      entity: "profile",
      first: { languageId: "e2e-polish", proficiency: "B2" },
      second: { languageId: "e2e-english", proficiency: "C1" },
    },
    {
      path: "/cvs/skills/" + cv.id,
      list: "skills",
      entity: "cv",
      first: { skillId: "e2e-js", mastery: "Expert" },
      second: { skillId: "e2e-css", mastery: "Advanced" },
    },
  ]) {
    const results = await Promise.all(
      [first, first].map((data) => page.request.post(api + path, { data })),
    );
    expect(results.map((result) => result.status()).sort()).toEqual([201, 409]);
    const success = await results.find((result) => result.status() === 201)!.json();
    expect(success[entity][list]).toHaveLength(1);
    const another = await page.request.post(api + path, { data: second });
    expect(another.status()).toBe(201);
    const edited = await page.request.patch(api + path + "/" + success[entity][list][0].id, {
      data: second,
    });
    expect(edited.status()).toBe(409);
  }
});
