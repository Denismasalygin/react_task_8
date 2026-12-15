/*
  Warnings:

  - You are about to alter the column `end_date` on the `cv_projects` table. The data in that column could be lost. The data in that column will be cast from `String` to `DateTime`.
  - You are about to alter the column `start_date` on the `cv_projects` table. The data in that column could be lost. The data in that column will be cast from `String` to `DateTime`.
  - You are about to drop the column `full_name` on the `profiles` table. All the data in the column will be lost.
  - You are about to alter the column `end_date` on the `projects` table. The data in that column could be lost. The data in that column will be cast from `String` to `DateTime`.
  - You are about to alter the column `start_date` on the `projects` table. The data in that column could be lost. The data in that column will be cast from `String` to `DateTime`.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_cv_projects" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "internal_name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "domain" TEXT NOT NULL,
    "start_date" DATETIME NOT NULL,
    "end_date" DATETIME,
    "cv_id" TEXT NOT NULL,
    "project_id" TEXT NOT NULL,
    CONSTRAINT "cv_projects_cv_id_fkey" FOREIGN KEY ("cv_id") REFERENCES "cvs" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "cv_projects_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_cv_projects" ("cv_id", "description", "domain", "end_date", "id", "internal_name", "name", "project_id", "start_date") SELECT "cv_id", "description", "domain", "end_date", "id", "internal_name", "name", "project_id", "start_date" FROM "cv_projects";
DROP TABLE "cv_projects";
ALTER TABLE "new_cv_projects" RENAME TO "cv_projects";
CREATE TABLE "new_profiles" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "avatar" TEXT,
    "user_id" TEXT NOT NULL,
    CONSTRAINT "profiles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_profiles" ("avatar", "first_name", "id", "last_name", "user_id") SELECT "avatar", "first_name", "id", "last_name", "user_id" FROM "profiles";
DROP TABLE "profiles";
ALTER TABLE "new_profiles" RENAME TO "profiles";
CREATE UNIQUE INDEX "profiles_user_id_key" ON "profiles"("user_id");
CREATE TABLE "new_projects" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "internal_name" TEXT NOT NULL,
    "domain" TEXT NOT NULL,
    "start_date" DATETIME NOT NULL,
    "end_date" DATETIME,
    "description" TEXT NOT NULL
);
INSERT INTO "new_projects" ("description", "domain", "end_date", "id", "internal_name", "name", "start_date") SELECT "description", "domain", "end_date", "id", "internal_name", "name", "start_date" FROM "projects";
DROP TABLE "projects";
ALTER TABLE "new_projects" RENAME TO "projects";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
