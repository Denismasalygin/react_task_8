"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

import { Box, Button, TextField, Typography } from "@mui/material";

import { useAuthStore } from "@/features/auth/model/auth.store";

import { getInitialCvsMock } from "../../cvs-section/model/cvs.mock";
import { getInitialCvSkillsMock } from "../../cv-skills/model/cv-skills.mock";
import {
  INITIAL_CV_PROJECTS_MOCK,
  AVAILABLE_PROJECTS_MOCK,
} from "../../cv-projects/model/cv-projects.mock";
import { INITIAL_LANGUAGES_MOCK } from "@/features/languages/model/languages.mock";

import type { SkillGroup } from "@/features/skills/model/skills.types";
import type { CvProject, CvProjectDisplay } from "../../cv-projects/model/cv-projects.types";

import { CvSkillsSection } from "../../cv-skills/ui/cvSkillsSection";
import { CvProjectsSection } from "../../cv-projects/ui/cvProjectsSection";
import { CvPreview } from "../../cv-preview/ui/cvPreview";

import type { CvsDetailsProps, CvDetailsValues, CvTab } from "../model/cvsDetails.types";

import styles from "./cvsDetails.module.css";

export function CvsDetails({ cvId }: CvsDetailsProps) {
  const t = useTranslations("cvs");
  const locale = useLocale();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<CvTab>("details");

  const user = useAuthStore((state) => state.user);
  const employeeEmail = user?.email ?? "";

  const cv = getInitialCvsMock(employeeEmail).find((item) => item.id === cvId);

  const [name, setName] = useState(cv?.name ?? "");
  const [education, setEducation] = useState(cv?.education ?? "");
  const [description, setDescription] = useState(cv?.description ?? "");

  const [savedValues, setSavedValues] = useState<CvDetailsValues>({
    name: cv?.name ?? "",
    education: cv?.education ?? "",
    description: cv?.description ?? "",
  });

  const [skills, setSkills] = useState<SkillGroup[]>(getInitialCvSkillsMock);
  const [projects, setProjects] = useState<CvProject[]>(INITIAL_CV_PROJECTS_MOCK);

  const displayedProjects = useMemo<CvProjectDisplay[]>(() => {
    return projects.flatMap((participation) => {
      const project = AVAILABLE_PROJECTS_MOCK.find((item) => item.id === participation.projectId);

      if (!project) return [];

      return [{ ...participation, project }];
    });
  }, [projects]);

  if (!cv) {
    return (
      <Box className={styles.notFound}>
        <Typography>{t("notFound")}</Typography>

        <Button onClick={() => router.push(`/${locale}/cvs`)} className={styles.backButton}>
          {t("backToCvs")}
        </Button>
      </Box>
    );
  }

  const isDirty =
    name !== savedValues.name ||
    education !== savedValues.education ||
    description !== savedValues.description;

  const handleUpdate = () => {
    setSavedValues({
      name,
      education,
      description,
    });
  };

  const previewCv = {
    ...cv,
    ...savedValues,
  };

  return (
    <Box className={styles.detailsPage}>
      <Box className={styles.breadcrumbs}>
        <Button onClick={() => router.push(`/${locale}/cvs`)} className={styles.breadcrumbLink}>
          {t("title")}
        </Button>

        <Typography className={styles.breadcrumbSeparator}>&gt;</Typography>

        <Typography className={styles.breadcrumbCurrent}>{name}</Typography>
      </Box>

      <Box className={styles.tabs}>
        <Button
          className={`${styles.tab} ${activeTab === "details" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("details")}
        >
          {t("details")}
        </Button>

        <Button
          className={`${styles.tab} ${activeTab === "skills" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("skills")}
        >
          {t("skills")}
        </Button>

        <Button
          className={`${styles.tab} ${activeTab === "projects" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("projects")}
        >
          {t("projects")}
        </Button>

        <Button
          className={`${styles.tab} ${activeTab === "preview" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("preview")}
        >
          {t("preview")}
        </Button>
      </Box>

      {activeTab === "details" && (
        <Box
          component="form"
          className={styles.form}
          onSubmit={(event) => {
            event.preventDefault();
            handleUpdate();
          }}
        >
          <TextField
            label={t("name")}
            value={name}
            onChange={(event) => setName(event.target.value)}
            fullWidth
            required
            className={styles.textField}
          />

          <TextField
            label={t("education")}
            value={education}
            onChange={(event) => setEducation(event.target.value)}
            fullWidth
            className={styles.textField}
          />

          <TextField
            label={t("description")}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            multiline
            minRows={5}
            fullWidth
            className={styles.descriptionField}
            slotProps={{
              input: {
                className: styles.descriptionInput,
              },
              htmlInput: {
                className: styles.descriptionTextarea,
              },
            }}
          />

          <Box className={styles.actions}>
            <Button
              type="submit"
              variant="contained"
              disabled={!isDirty || !name.trim()}
              className={styles.updateButton}
            >
              {t("update")}
            </Button>
          </Box>
        </Box>
      )}

      {activeTab === "skills" && (
        <CvSkillsSection key={cvId} groups={skills} setGroups={setSkills} />
      )}

      {activeTab === "projects" && (
        <CvProjectsSection key={cvId} projects={projects} setProjects={setProjects} />
      )}

      {activeTab === "preview" && (
        <CvPreview
          cv={previewCv}
          employeeName={user?.profile?.full_name || employeeEmail}
          skills={skills}
          languages={INITIAL_LANGUAGES_MOCK}
          projects={displayedProjects}
        />
      )}
    </Box>
  );
}
