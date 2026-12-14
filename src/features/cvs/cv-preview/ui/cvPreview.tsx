"use client";

import { Box, Button, Typography } from "@mui/material";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import { CV_PROFESSIONAL_SKILLS_MOCK } from "../model/cv-professional-skills.mock";
import { formatProjectPeriod } from "../model/cv-preview.utils";

import type { CvPreviewProps } from "../model/cv-preview.types";

import styles from "./cvPreview.module.css";

export function CvPreview({ cv, employeeName, skills, languages, projects }: CvPreviewProps) {
  const handleExport = () => {
    window.print();
  };

  const professionalTitle = cv.name;

  return (
    <Box className={styles.previewPage}>
      <Box className={styles.toolbar}>
        <Typography className={styles.toolbarTitle}>CV Preview</Typography>

        <Button
          variant="contained"
          startIcon={<FileDownloadOutlinedIcon />}
          onClick={handleExport}
          className={styles.exportButton}
        >
          Export PDF
        </Button>
      </Box>

      <Box className={styles.document}>
        <Box className={styles.documentHeader}>
          <Box>
            <Typography className={styles.employeeName}>{employeeName}</Typography>

            <Typography className={styles.professionalTitle}>{professionalTitle}</Typography>
          </Box>
        </Box>

        <Box className={styles.mainGrid}>
          <Box className={styles.leftColumn}>
            <Box className={styles.section}>
              <Typography className={styles.sectionTitle}>Education</Typography>

              <Typography className={styles.bodyText}>{cv.education || "Not specified"}</Typography>
            </Box>

            <Box className={styles.section}>
              <Typography className={styles.sectionTitle}>Language proficiency</Typography>

              <Box className={styles.languageList}>
                {languages.map((language) => (
                  <Box key={language.id} className={styles.languageItem}>
                    <Typography className={styles.languageName}>{language.name}</Typography>

                    <Typography className={styles.languageLevel}>{language.proficiency}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            <Box className={styles.section}>
              <Typography className={styles.sectionTitle}>Domains</Typography>

              <Box className={styles.tagList}>
                {Array.from(new Set(projects.map((item) => item.project.domain))).map((domain) => (
                  <span key={domain} className={styles.tag}>
                    {domain}
                  </span>
                ))}
              </Box>
            </Box>
          </Box>

          <Box className={styles.rightColumn}>
            <Box className={styles.section}>
              <Typography className={styles.sectionTitle}>CV title</Typography>

              <Typography className={styles.cvTitle}>{cv.name}</Typography>
            </Box>

            <Box className={styles.section}>
              <Typography className={styles.sectionTitle}>Description</Typography>

              <Typography className={styles.bodyText}>
                {cv.description || "No description"}
              </Typography>
            </Box>

            <Box className={styles.section}>
              <Typography className={styles.sectionTitle}>Skills</Typography>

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

        <Box className={styles.projectsSection}>
          <Typography className={styles.sectionTitle}>Projects</Typography>

          {projects.map((item) => (
            <Box key={item.id} className={styles.project}>
              <Box className={styles.projectInfo}>
                <Typography className={styles.projectName}>{item.project.name}</Typography>

                <Typography className={styles.bodyText}>{item.project.description}</Typography>
              </Box>

              <Box className={styles.projectDetails}>
                <Box className={styles.projectDetail}>
                  <Typography className={styles.detailLabel}>Project role</Typography>

                  <Typography className={styles.bodyText}>
                    {item.responsibilities[0] || "Not specified"}
                  </Typography>
                </Box>

                <Box className={styles.projectDetail}>
                  <Typography className={styles.detailLabel}>Period</Typography>

                  <Typography className={styles.bodyText}>
                    {formatProjectPeriod(item.startDate, item.endDate)}
                  </Typography>
                </Box>

                <Box className={styles.projectDetail}>
                  <Typography className={styles.detailLabel}>Responsibilities</Typography>

                  <ul className={styles.responsibilities}>
                    {item.responsibilities.map((responsibility, index) => (
                      <li key={`${item.id}-${index}`}>{responsibility}</li>
                    ))}
                  </ul>
                </Box>

                <Box className={styles.projectDetail}>
                  <Typography className={styles.detailLabel}>Environment</Typography>

                  <Box className={styles.tagList}>
                    {item.project.environment.map((technology) => (
                      <span key={technology} className={styles.tag}>
                        {technology}
                      </span>
                    ))}
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        <Box className={styles.professionalSkillsSection}>
          <Typography className={styles.professionalSkillsTitle}>Professional skills</Typography>

          <Box className={styles.professionalSkillsTable}>
            <Box className={styles.professionalSkillsHeader}>
              <Typography className={styles.professionalSkillsColumn}>Skills</Typography>

              <Typography className={styles.professionalSkillsColumn}>
                Experience in years
              </Typography>

              <Typography className={styles.professionalSkillsColumn}>Last used</Typography>
            </Box>

            {CV_PROFESSIONAL_SKILLS_MOCK.map((item) => (
              <Box key={item.id} className={styles.professionalSkillsRow}>
                <Box className={styles.professionalSkillsColumn}>
                  <Typography className={styles.professionalSkillsCategory}>
                    {item.category}
                  </Typography>

                  <Typography className={styles.professionalSkillsNames}>
                    {item.skills.join(", ")}
                  </Typography>
                </Box>

                <Typography className={styles.professionalSkillsColumn}>
                  {item.experienceYears}
                </Typography>

                <Typography className={styles.professionalSkillsColumn}>{item.lastUsed}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
