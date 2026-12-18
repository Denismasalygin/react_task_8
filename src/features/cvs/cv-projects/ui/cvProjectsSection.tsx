"use client";

import { useState } from "react";

import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import AddIcon from "@mui/icons-material/Add";

import { useTranslations } from "next-intl";

import { useCvProjects } from "../model/useCvProjects";

import type {
  CvProjectDialogMode,
  CvProjectDisplay,
  CvProjectFormValues,
  CvProjectsSectionProps,
} from "../model/cv-projects.types";

import { CvProjectDialog } from "../components/cv-project-dialog/cvProjectDialog";

import styles from "./cvProjectsSection.module.css";

function formatProjectDate(date: string | null, tillNow: string) {
  if (!date) return tillNow;

  const [year, month, day] = date.slice(0, 10).split("-");

  return `${day}/${month}/${year}`;
}

export function CvProjectsSection({
  cvId,
  projects: initialProjects,
  setProjects,
}: CvProjectsSectionProps) {
  const t = useTranslations("cvs");

  const {
    projects,
    availableProjects,
    searchQuery,
    sortDirection,
    isLoading,
    error,
    setSearchQuery,
    handleSortByEndDate,
    handleAddProject,
    handleUpdateProject,
    handleDeleteProject,
  } = useCvProjects(cvId, initialProjects, setProjects);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<CvProjectDialogMode>("create");
  const [selectedProject, setSelectedProject] = useState<CvProjectDisplay | null>(null);

  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [selectedParticipationId, setSelectedParticipationId] = useState<string | null>(null);

  const handleOpenCreate = () => {
    setDialogMode("create");
    setSelectedProject(null);
    setIsDialogOpen(true);
  };

  const handleOpenUpdate = (project: CvProjectDisplay) => {
    setDialogMode("update");
    setSelectedProject(project);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedProject(null);
    setDialogMode("create");
  };

  const handleSubmit = async (values: CvProjectFormValues) => {
    if (dialogMode === "update" && selectedProject) {
      await handleUpdateProject(selectedProject.id, values);
    } else {
      await handleAddProject(values);
    }

    handleCloseDialog();
  };

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>, participationId: string) => {
    setMenuAnchor(event.currentTarget);
    setSelectedParticipationId(participationId);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
    setSelectedParticipationId(null);
  };

  const handleDelete = async () => {
    if (!selectedParticipationId) return;

    try {
      await handleDeleteProject(selectedParticipationId);
    } finally {
      handleCloseMenu();
    }
  };

  return (
    <Box className={styles.projectsPage}>
      <Box className={styles.toolbar}>
        <TextField
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder={t("projectsSearch")}
          size="small"
          className={styles.searchField}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
        />

        <Button
          onClick={handleOpenCreate}
          disabled={isLoading || availableProjects.length === 0}
          className={styles.addButton}
          startIcon={<AddIcon />}
        >
          <span className={styles.addLabel}>{t("addProject")}</span>
        </Button>
      </Box>

      {error && (
        <Typography color="error" role="alert">
          {error}
        </Typography>
      )}

      {isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", padding: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box className={styles.table}>
          <Box className={styles.tableHeader}>
            <Typography className={styles.nameColumn}>{t("projectName")}</Typography>

            <Typography className={styles.domainColumn}>{t("domain")}</Typography>

            <Typography className={styles.dateColumn}>{t("startDate")}</Typography>

            <button type="button" className={styles.sortButton} onClick={handleSortByEndDate}>
              {t("endDate")}
              <ArrowDownwardIcon
                className={sortDirection === "asc" ? styles.sortAscending : styles.sortDescending}
              />
            </button>

            <Box className={styles.menuColumn} />
          </Box>

          {projects.length === 0 ? (
            <Typography className={styles.empty}>{t("projectsEmpty")}</Typography>
          ) : (
            projects.map((item) => (
              <Box key={item.id} className={styles.projectRow}>
                <Box className={styles.projectMain}>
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

                  <Typography className={styles.domainColumn}>{item.project.domain}</Typography>

                  <Typography className={styles.dateColumn}>
                    {formatProjectDate(item.startDate, "")}
                  </Typography>

                  <Typography className={styles.dateColumn}>
                    {formatProjectDate(item.endDate, t("tillNow"))}
                  </Typography>

                  <Box className={styles.menuColumn}>
                    <IconButton
                      size="small"
                      className={styles.menuButton}
                      aria-label={t("projectActions")}
                      onClick={(event) => handleOpenMenu(event, item.id)}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </Box>
                </Box>

                <Typography className={styles.description}>{item.project.description}</Typography>

                <Box className={styles.tags}>
                  {item.responsibilities.map((responsibility, index) => (
                    <span key={`${item.id}-responsibility-${index}`} className={styles.tag}>
                      {responsibility}
                    </span>
                  ))}
                </Box>
              </Box>
            ))
          )}
        </Box>
      )}

      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleCloseMenu}>
        <MenuItem onClick={handleDelete}>{t("delete")}</MenuItem>
      </Menu>

      <CvProjectDialog
        key={`${dialogMode}-${selectedProject?.id ?? "new"}`}
        open={isDialogOpen}
        mode={dialogMode}
        availableProjects={availableProjects}
        project={selectedProject}
        onClose={handleCloseDialog}
        onSubmit={handleSubmit}
      />
    </Box>
  );
}
