"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

import { Box, Button, CircularProgress, TextField, Typography } from "@mui/material";

import { useAuthStore } from "@/features/auth/model/auth.store";

import { getCvById, updateCv, type Cv as BackendCv } from "../../cvs-section/api/cvs.api";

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

  const user = useAuthStore((state) => state.user);
  const employeeEmail = user?.email ?? "";

  const [activeTab, setActiveTab] = useState<CvTab>("details");

  const [cv, setCv] = useState<BackendCv | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [name, setName] = useState("");
  const [education, setEducation] = useState("");
  const [description, setDescription] = useState("");

  const [savedValues, setSavedValues] = useState<CvDetailsValues>({
    name: "",
    education: "",
    description: "",
  });

  const [skills, setSkills] = useState<SkillGroup[]>([]);
  const [projects, setProjects] = useState<CvProject[]>([]);

  useEffect(() => {
    let isCancelled = false;

    getCvById(cvId)
      .then((result) => {
        if (isCancelled) return;

        setCv(result);

        const values = {
          name: result.name,
          education: result.education ?? "",
          description: result.description ?? "",
        };

        setName(values.name);
        setEducation(values.education);
        setDescription(values.description);
        setSavedValues(values);

        setProjects(
          result.projects.map((project) => ({
            id: project.id,
            projectId: project.project_id,
            startDate: project.start_date,
            endDate: project.end_date,
            responsibilities: project.responsibilities
              ? project.responsibilities.split("\n").filter(Boolean)
              : [],
          })),
        );

        setError(null);
      })
      .catch((error) => {
        if (isCancelled) return;

        setError(error instanceof Error ? error.message : "Failed to load CV");
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [cvId]);

  const displayedProjects = useMemo<CvProjectDisplay[]>(() => {
    if (!cv) return [];

    return cv.projects.map((project) => ({
      id: project.id,
      projectId: project.project_id,
      startDate: project.start_date,
      endDate: project.end_date,
      responsibilities: project.responsibilities
        ? project.responsibilities.split("\n").filter(Boolean)
        : [],
      project: {
        id: project.project_id,
        name: project.name,
        internal_name: project.internal_name,
        domain: project.domain,
        description: project.description,
        start_date: project.start_date,
        end_date: project.end_date,
      },
    }));
  }, [cv]);

  const handleUpdate = useCallback(async () => {
    if (!cv || !name.trim() || isSaving) return;

    try {
      setIsSaving(true);
      setError(null);

      const updatedCv = await updateCv(cvId, {
        name: name.trim(),
        education: education.trim(),
        description: description.trim(),
      });

      setCv(updatedCv);

      const values = {
        name: updatedCv.name,
        education: updatedCv.education ?? "",
        description: updatedCv.description ?? "",
      };

      setName(values.name);
      setEducation(values.education);
      setDescription(values.description);
      setSavedValues(values);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to update CV");
    } finally {
      setIsSaving(false);
    }
  }, [cv, cvId, name, education, description, isSaving]);

  if (isLoading) {
    return (
      <Box className={styles.notFound}>
        <CircularProgress />
      </Box>
    );
  }

  if (!cv || error) {
    return (
      <Box className={styles.notFound}>
        <Typography>{error || t("notFound")}</Typography>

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

  const previewCv = {
    id: cv.id,
    name: savedValues.name,
    education: savedValues.education,
    description: savedValues.description,
    employeeEmail,
  };

  const activeTabLabel = activeTab === "details" ? null : t(activeTab);

  return (
    <Box className={styles.detailsPage}>
      <Box className={styles.breadcrumbs}>
        <Button onClick={() => router.push(`/${locale}/cvs`)} className={styles.breadcrumbLink}>
          {t("title")}
        </Button>

        <Typography className={styles.breadcrumbSeparator}>&gt;</Typography>

        <Typography className={styles.breadcrumbCurrent}>{name}</Typography>

        {activeTabLabel && (
          <>
            <Typography className={styles.breadcrumbSeparator}>&gt;</Typography>
            <Typography className={styles.breadcrumbTab}>{activeTabLabel}</Typography>
          </>
        )}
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
            void handleUpdate();
          }}
        >
          <TextField
            label={t("name")}
            value={name}
            onChange={(event) => setName(event.target.value)}
            fullWidth
            required
            disabled={isSaving}
            className={styles.textField}
          />

          <TextField
            label={t("education")}
            value={education}
            onChange={(event) => setEducation(event.target.value)}
            fullWidth
            disabled={isSaving}
            className={styles.textField}
          />

          <TextField
            label={t("description")}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            multiline
            minRows={5}
            fullWidth
            disabled={isSaving}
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

          {error && <Typography color="error">{error}</Typography>}

          <Box className={styles.actions}>
            <Button
              type="submit"
              variant="contained"
              disabled={!isDirty || !name.trim() || isSaving}
              className={styles.updateButton}
            >
              {isSaving ? <CircularProgress size={20} color="inherit" /> : t("update")}
            </Button>
          </Box>
        </Box>
      )}

      {activeTab === "skills" && (
        <CvSkillsSection key={cvId} cvId={cvId} groups={skills} setGroups={setSkills} />
      )}

      {activeTab === "projects" && (
        <CvProjectsSection key={cvId} cvId={cvId} projects={projects} setProjects={setProjects} />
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
