"use client";

import { Box, Chip, Checkbox, IconButton, Typography } from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";

import { useTranslations } from "next-intl";

import styles from "./projectCatalogSection.module.css";

function formatProjectDate(date: string | null): string {
  if (!date) return "";

  const match = date.slice(0, 10).match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (!match) return date.slice(0, 10);

  const [, year, month, day] = match;

  return `${day}.${month}.${year}`;
}

import type { ProjectCardProps } from "./ProjectCard.type";
export function ProjectCard({
  project,
  isSelected,
  isDeleting,
  isSaving,
  handleToggleProject,
  handleOpenUpdateDialog,
}: ProjectCardProps) {
  const t = useTranslations("Projects");
  return (
    <Box className={`${styles.projectCard} ${isSelected ? styles.selectedProject : ""}`}>
      <Checkbox
        checked={isSelected}
        slotProps={{ input: { "aria-label": project.name } }}
        onChange={() => handleToggleProject(project.id)}
        disabled={isDeleting}
        size="small"
        className={styles.checkbox}
      />

      <Box className={styles.projectInfo}>
        <Typography className={styles.projectName}>{project.name}</Typography>

        <Typography className={styles.domain}>{project.domain}</Typography>

        <Typography className={styles.dates}>
          {formatProjectDate(project.start_date)}
          {" — "}
          {project.end_date ? formatProjectDate(project.end_date) : t("present")}
        </Typography>
        <Typography className={styles.description}>{project.description}</Typography>
        {!!project.environment.length && (
          <Box className={styles.environment}>
            {project.environment.map((skill) => (
              <Chip key={skill.id} label={skill.name} size="small" variant="outlined" />
            ))}
          </Box>
        )}
      </Box>

      <IconButton
        onClick={() => handleOpenUpdateDialog(project)}
        disabled={isDeleting || isSaving}
        className={styles.editButton}
        aria-label={t("editProject")}
      >
        <EditIcon />
      </IconButton>
    </Box>
  );
}
