BEGIN TRANSACTION;

CREATE UNIQUE INDEX "profile_skills_profile_id_skill_id_key" ON "profile_skills"("profile_id", "skill_id");
CREATE UNIQUE INDEX "profile_languages_profile_id_language_id_key" ON "profile_languages"("profile_id", "language_id");
CREATE UNIQUE INDEX "cv_skills_cv_id_skill_id_key" ON "cv_skills"("cv_id", "skill_id");

COMMIT;
