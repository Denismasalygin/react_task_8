"use client";

import { useCallback, useState } from "react";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

import { Box, Button, CircularProgress, TextField, Typography } from "@mui/material";

import { useAuthStore } from "@/features/auth/model/auth.store";

import { CvSkillsSection } from "../../cv-skills/ui/cvSkillsSection";
import { CvProjectsSection } from "../../cv-projects/ui/cvProjectsSection";
import { CvPreview } from "../../cv-preview/ui/cvPreview";

import type { CvsDetailsProps, CvTab } from "../model/cvsDetails.type";

import { useCvDetails } from "../model/useCvDetails";

import styles from "./cvsDetails.module.css";

export function CvsDetails({ cvId }: CvsDetailsProps) {
  const t = useTranslations("cvs");
  const locale = useLocale();
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const employeeEmail = user?.email ?? "";

  const [activeTab, setActiveTab] = useState<CvTab>("details");

  const { data, form, save } = useCvDetails(cvId);
  const { skills } = data.data;
  const handleBack = useCallback(() => {
    router.push(`/${locale}/cvs`);
  }, [router, locale]);

  const error = save.error ?? data.data.error;

  if (data.data.isLoading) {
    return (
      <Box className={styles.notFound}>
        <CircularProgress />
      </Box>
    );
  }

  if (!data.data.cv || data.data.error) {
    return (
      <Box className={styles.notFound}>
        <Typography>{error || t("notFound")}</Typography>

        <Button onClick={handleBack} className={styles.backButton}>
          {t("backToCvs")}
        </Button>
      </Box>
    );
  }

  const previewCv = {
    id: data.data.cv.id,
    name: form.values.name,
    education: form.values.education,
    description: form.values.description,
    employeeEmail,
  };

  const activeTabLabel = activeTab === "details" ? null : t(activeTab);

  return (
    <Box className={styles.detailsPage}>
      <Box className={styles.breadcrumbs}>
        <Button onClick={handleBack} className={styles.breadcrumbLink}>
          {t("title")}
        </Button>

        <Typography className={styles.breadcrumbSeparator}>&gt;</Typography>

        <Typography className={styles.breadcrumbCurrent}>{form.values.name}</Typography>

        {activeTabLabel && (
          <>
            <Typography className={styles.breadcrumbSeparator}>&gt;</Typography>
            <Typography className={styles.breadcrumbTab}>{activeTabLabel}</Typography>
          </>
        )}
      </Box>

      <Box className={styles.tabs}>
        {(["details", "skills", "projects", "preview"] as const).map((tab) => (
          <Button
            key={tab}
            aria-pressed={tab === activeTab}
            className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {t(tab)}
          </Button>
        ))}
      </Box>

      {activeTab === "details" && (
        <Box
          component="form"
          className={styles.form}
          onSubmit={(event) => {
            event.preventDefault();
            void save.handleUpdate();
          }}
        >
          <TextField
            label={t("name")}
            value={form.values.name}
            onChange={(event) => form.setName(event.target.value)}
            fullWidth
            required
            disabled={save.isSaving}
            className={styles.textField}
          />

          <TextField
            label={t("education")}
            value={form.values.education}
            onChange={(event) => form.setEducation(event.target.value)}
            fullWidth
            disabled={save.isSaving}
            className={styles.textField}
          />

          <TextField
            label={t("description")}
            value={form.values.description}
            onChange={(event) => form.setDescription(event.target.value)}
            multiline
            minRows={5}
            fullWidth
            disabled={save.isSaving}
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
              disabled={!form.isDirty || !form.values.name.trim() || save.isSaving}
              className={styles.updateButton}
            >
              {save.isSaving ? <CircularProgress size={20} color="inherit" /> : t("update")}
            </Button>
          </Box>
        </Box>
      )}

      {activeTab === "skills" && (
        <CvSkillsSection
          key={cvId}
          cvId={cvId}
          groups={skills}
          setGroups={data.handlers.setSkills}
        />
      )}

      {activeTab === "projects" && (
        <CvProjectsSection
          key={cvId}
          cvId={cvId}
          projects={data.data.projects}
          onUpdated={data.handlers.setCv}
        />
      )}

      {activeTab === "preview" && (
        <CvPreview
          cv={previewCv}
          employeeName={user?.profile?.full_name || employeeEmail}
          skills={skills}
          languages={data.data.cv.languages}
          projects={data.data.displayedProjects}
        />
      )}
    </Box>
  );
}
