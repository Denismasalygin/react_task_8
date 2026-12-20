"use client";

import { ProfessionalSkills } from "./ProfessionalSkills";
import { Box, Button, Typography } from "@mui/material";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import { useTranslations } from "next-intl";

import { formatProjectPeriod } from "../model/cv-preview.utils";

import type { CvPreviewProps } from "../model/cv-preview.type";

import styles from "./cvPreview.module.css";

export function CvPreview({
  cv,
  employeeName,
  employeePosition,
  skills,
  languages,
  projects,
}: CvPreviewProps) {
  const t = useTranslations("cvs");

  return (
    <Box className={styles.previewPage}>
      <Box className={styles.document}>
        <Box className={styles.documentHeader}>
          <Box>
            <Typography className={styles.employeeName}>{employeeName}</Typography>
            {employeePosition && (
              <Typography className={styles.professionalTitle}>{employeePosition}</Typography>
            )}
            <Typography className={styles.professionalTitle}>{cv.name}</Typography>
          </Box>

          <Button
            variant="outlined"
            startIcon={<FileDownloadOutlinedIcon />}
            onClick={() => window.print()}
            className={styles.exportButton}
          >
            {t("previewExportPdf")}
          </Button>
        </Box>

        <Box className={styles.mainGrid}>
          <Box className={styles.leftColumn}>
            <Box className={styles.section}>
              <Typography className={styles.sectionTitle}>{t("education")}</Typography>
              <Typography className={styles.bodyText}>
                {cv.education || t("previewNotSpecified")}
              </Typography>
            </Box>

            <Box className={styles.section}>
              <Typography className={styles.sectionTitle}>
                {t("previewLanguageProficiency")}
              </Typography>
              <Box className={styles.languageList}>
                {!languages.length && <Typography>{t("previewNotSpecified")}</Typography>}
                {languages.map((language) => (
                  <Box key={language.id} className={styles.languageItem}>
                    <Typography className={styles.languageName}>
                      {language.language.name}
                    </Typography>
                    <Typography className={styles.languageLevel}>{language.proficiency}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {projects.length > 0 && (
              <Box className={styles.section}>
                <Typography className={styles.sectionTitle}>{t("previewDomains")}</Typography>
                <Box className={styles.tagList}>
                  {Array.from(new Set(projects.map((item) => item.project.domain))).map(
                    (domain) => (
                      <span key={domain} className={styles.tag}>
                        {domain}
                      </span>
                    ),
                  )}
                </Box>
              </Box>
            )}
          </Box>

          <Box className={styles.rightColumn}>
            <Box className={styles.section}>
              <Typography className={styles.sectionTitle}>{t("previewCvTitle")}</Typography>
              <Typography className={styles.cvTitle}>{cv.name}</Typography>
            </Box>

            <Box className={styles.section}>
              <Typography className={styles.sectionTitle}>{t("description")}</Typography>
              <Typography className={styles.bodyText}>
                {cv.description || t("previewNoDescription")}
              </Typography>
            </Box>

            <Box className={styles.section}>
              <Typography className={styles.sectionTitle}>{t("skills")}</Typography>
              {skills.map((group) => (
                <Box key={group.id} className={styles.skillGroup}>
                  <Typography className={styles.groupTitle}>{group.title}</Typography>
                  <Box className={styles.tagList}>
                    {group.skills.map((skill) => (
                      <span key={skill.id} className={styles.tag}>
                        {skill.name}
                      </span>
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {projects.length > 0 && (
          <Box className={styles.projectsSection}>
            <Typography className={styles.sectionTitle}>{t("projects")}</Typography>

            {projects.map((item) => (
              <Box key={item.id} className={styles.project}>
                <Box className={styles.projectInfo}>
                  <Typography className={styles.projectName}>{item.project.name}</Typography>
                  <Typography className={styles.bodyText}>{item.project.description}</Typography>
                </Box>

                <Box className={styles.projectDetails}>
                  <Box className={styles.projectDetail}>
                    <Typography className={styles.detailLabel}>
                      {t("previewProjectRole")}
                    </Typography>
                    <Typography className={styles.bodyText}>
                      {item.responsibilities[0] || t("previewNotSpecified")}
                    </Typography>
                  </Box>

                  <Box className={styles.projectDetail}>
                    <Typography className={styles.detailLabel}>{t("previewPeriod")}</Typography>
                    <Typography className={styles.bodyText}>
                      {formatProjectPeriod(item.startDate, item.endDate, t("tillNow"))}
                    </Typography>
                  </Box>

                  <Box className={styles.projectDetail}>
                    <Typography className={styles.detailLabel}>{t("responsibilities")}</Typography>
                    <ul className={styles.responsibilities}>
                      {item.responsibilities.map((responsibility, index) => (
                        <li key={`${item.id}-${index}`}>{responsibility}</li>
                      ))}
                    </ul>
                  </Box>

                  <Box className={styles.projectDetail}>
                    <Typography className={styles.detailLabel}>{t("environment")}</Typography>
                    <Typography className={styles.bodyText}>
                      {item.project.environment.map((skill) => skill.name).join(", ") || "—"}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        )}

        <ProfessionalSkills skills={skills} projects={projects} />
      </Box>
    </Box>
  );
}
