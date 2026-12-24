// @vitest-environment node
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { afterEach, beforeEach, expect, it } from "vitest";

const migration = readFileSync(
  new URL(
    "../../backend/prisma/migrations/20261220000001_unique_profile_and_cv_assignments/migration.sql",
    import.meta.url,
  ),
  "utf8",
);

let database: DatabaseSync;

beforeEach(() => {
  database = new DatabaseSync(":memory:");
  database.exec(`
    CREATE TABLE profile_skills(profile_id TEXT NOT NULL, skill_id TEXT NOT NULL);
    CREATE TABLE profile_languages(profile_id TEXT NOT NULL, language_id TEXT NOT NULL);
    CREATE TABLE cv_skills(cv_id TEXT NOT NULL, skill_id TEXT NOT NULL);
  `);
});

afterEach(() => database.close());

it("preserves existing unique assignments and allows the same entry for different owners", () => {
  const tables = ["profile_skills", "profile_languages", "cv_skills"];
  for (const table of tables) {
    database.prepare(`INSERT INTO ${table} VALUES (?, ?)`).run("owner-1", "entry");
  }

  database.exec(migration);

  for (const table of tables) {
    const insert = database.prepare(`INSERT INTO ${table} VALUES (?, ?)`);
    expect(() => insert.run("owner-1", "entry")).toThrow(/UNIQUE constraint failed/);
    insert.run("owner-2", "entry");
    expect(database.prepare(`SELECT count(*) AS total FROM ${table}`).get()?.total).toBe(2);
  }
});

it("rolls back indexes and preserves rows when an existing duplicate blocks the migration", () => {
  database.exec("INSERT INTO cv_skills VALUES ('owner', 'skill'), ('owner', 'skill')");
  expect(() => database.exec(migration)).toThrow(/UNIQUE constraint failed/);
  database.exec("ROLLBACK");

  expect(database.prepare("SELECT count(*) AS total FROM cv_skills").get()?.total).toBe(2);
  expect(database.prepare("SELECT name FROM sqlite_master WHERE type = 'index'").all()).toEqual([]);
});
