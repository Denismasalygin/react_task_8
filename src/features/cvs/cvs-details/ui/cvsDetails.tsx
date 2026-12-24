"use client";

import { useCallback } from "react";

import { useLocale, useTranslations } from "next-intl";
import { getPathname, Link, usePathname, useRouter } from "@/i18n/navigation";
import { APP_ROUTES } from "@/shared/constants/app-routes";

import { Box, Button, CircularProgress, TextField, Typography } from "@mui/material";

import { useAuthStore } from "@/features/auth/model/auth.store";

import { CvSkillsSection } from "../../cv-skills/ui/cvSkillsSection";
import { CvProjectsSection } from "../../cv-projects/ui/cvProjectsSection";
import { CvPreview } from "../../cv-preview/ui/cvPreview";

import type { CvsDetailsProps } from "../model/cvsDetails.type";

import { useCvDetails } from "../model/useCvDetails";

import styles from "./cvsDetails.module.css";

const tabs = ["details", "skills", "projects", "preview"] as const;

export function CvsDetails({ cvId, activeTab: initialTab = "details" }: CvsDetailsProps) {
  const t = useTranslations("cvs");
  const router = useRouter();
  const locale = useLocale();
  const pathname = usePathname();
  const cvPath = `${APP_ROUTES.resume}/${encodeURIComponent(cvId)}`;
  const activeTab = tabs.find((tab) => pathname === `${cvPath}/${tab}`) ?? initialTab;

  const user = useAuthStore((state) => state.user);

  const { data, form, save } = useCvDetails(cvId);
  const { skills } = data.data;
  const handleBack = useCallback(() => {
    router.push(APP_ROUTES.resume);
  }, [router]);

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

  const { cv } = data.data;
  const isEditable = user?.id === cv.user_id || user?.role === "Admin";
  const employeeName =
    [cv.user.profile?.first_name, cv.user.profile?.last_name].filter(Boolean).join(" ") ||
    cv.user.email;

  const previewCv = {
    id: data.data.cv.id,
    name: form.values.name,
    education: form.values.education,
    description: form.values.description,
    ownerId: cv.user_id,
    ownerName: employeeName,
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
        {tabs.map((tab) => {
          const href = `${cvPath}/${tab}`;

          return (
            <Button
              key={tab}
              aria-current={tab === activeTab ? "page" : undefined}
              className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ""}`}
              component={Link}
              href={href}
              onNavigate={(event: { preventDefault: () => void }) => {
                event.preventDefault();
                // Keep the draft and loaded resume while switching tabs.
                if (tab !== activeTab) {
                  window.history.pushState(null, "", getPathname({ href, locale }));
                }
              }}
            >
              {t(tab)}
            </Button>
          );
        })}
      </Box>

      {activeTab === "details" && (
        <Box
          component="form"
          className={styles.form}
          onSubmit={(event) => {
            event.preventDefault();
            if (isEditable) void save.handleUpdate();
          }}
        >
          <TextField
            label={t("name")}
            value={form.values.name}
            onChange={(event) => form.setName(event.target.value)}
            fullWidth
            slotProps={{ input: { readOnly: !isEditable } }}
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
            slotProps={{ input: { readOnly: !isEditable } }}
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
                readOnly: !isEditable,
              },
              htmlInput: {
                className: styles.descriptionTextarea,
              },
            }}
          />

          {error && <Typography color="error">{error}</Typography>}

          {isEditable && (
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
          )}
        </Box>
      )}

      {activeTab === "skills" && (
        <CvSkillsSection
          key={cvId}
          cvId={cvId}
          isEditable={isEditable}
          groups={skills}
          setGroups={data.handlers.setSkills}
        />
      )}

      {activeTab === "projects" && (
        <CvProjectsSection
          key={cvId}
          cvId={cvId}
          isEditable={isEditable}
          projects={data.data.projects}
          onUpdated={data.handlers.setCv}
        />
      )}

      {activeTab === "preview" && (
        <CvPreview
          cv={previewCv}
          employeeName={employeeName}
          employeePosition={cv.user.position?.name}
          skills={skills}
          languages={data.data.cv.languages}
          projects={data.data.displayedProjects}
        />
      )}
    </Box>
  );
}
