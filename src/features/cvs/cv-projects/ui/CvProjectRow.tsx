"use client";

import { Box, IconButton, Typography } from "@mui/material";

import MoreVertIcon from "@mui/icons-material/MoreVert";

import { useTranslations } from "next-intl";

import styles from "./cvProjectsSection.module.css";

function formatProjectDate(date: string | null, tillNow: string) {
  if (!date) return tillNow;

  const [year, month, day] = date.slice(0, 10).split("-");

  return `${day}.${month}.${year}`;
}

import type { CvProjectRowProps } from "./CvProjectRow.type";
export function CvProjectRow({
  item,
  isEditable,
  handleOpenUpdate,
  handleOpenMenu,
}: CvProjectRowProps) {
  const t = useTranslations("cvs");
  return (
    <Box className={styles.projectRow}>
      <Box className={styles.projectMain}>
        {isEditable ? (
          <Typography
            className={`${styles.nameColumn} ${styles.projectNameButton}`}
            onClick={() => handleOpenUpdate(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                handleOpenUpdate(item);
              }
            }}
          >
            {item.project.name}
          </Typography>
        ) : (
          <Typography className={styles.nameColumn}>{item.project.name}</Typography>
        )}

        <Typography className={styles.domainColumn}>{item.project.domain}</Typography>

        <Typography className={styles.dateColumn}>
          {formatProjectDate(item.startDate, "")}
        </Typography>

        <Typography className={styles.dateColumn}>
          {formatProjectDate(item.endDate, t("tillNow"))}
        </Typography>

        <Box className={styles.menuColumn}>
          {isEditable && (
            <IconButton
              size="small"
              className={styles.menuButton}
              aria-label={t("projectActions")}
              onClick={(event) => handleOpenMenu(event, item.id)}
            >
              <MoreVertIcon />
            </IconButton>
          )}
        </Box>
      </Box>

      <Typography className={styles.description}>{item.project.description}</Typography>

      {item.responsibilities.map((text, index) => (
        <Typography key={index} className={styles.description}>
          {text}
        </Typography>
      ))}
      <Box className={styles.tags}>
        {item.project.environment.map((skill) => (
          <span key={skill.id} className={styles.tag}>
            {skill.name}
          </span>
        ))}
      </Box>
    </Box>
  );
}
