"use client";

import { useState } from "react";

import {
  Box,
  Button,
  CircularProgress,
  InputAdornment,
  Menu,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";

import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import AddIcon from "@mui/icons-material/Add";

import { useTranslations } from "next-intl";

import { useParticipationDialog } from "../model/useParticipationDialog";
import { useCvProjects } from "../model/useCvProjects";

import type { CvProjectsSectionProps } from "../model/cv-projects.type";

import { CvProjectDialog } from "../components/cv-project-dialog/cvProjectDialog";

import styles from "./cvProjectsSection.module.css";

import { CvProjectRow } from "./CvProjectRow";
export function CvProjectsSection({
  cvId,
  projects: initialProjects,
  onUpdated,
}: CvProjectsSectionProps) {
  const t = useTranslations("cvs");

  const { data, state, handlers } = useCvProjects(cvId, initialProjects, onUpdated);

  const { projects, availableProjects } = data;
  const { searchQuery, sortDirection, isLoading, error } = state;
  const {
    setSearchQuery,
    handleSortByEndDate,

    handleDeleteProject,
  } = handlers;

  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [selectedParticipationId, setSelectedParticipationId] = useState<string | null>(null);

  const {
    isDialogOpen,
    dialogMode,
    selectedProject,
    handleOpenCreate,
    handleOpenUpdate,
    handleCloseDialog,
    handleSubmit,
  } = useParticipationDialog(handlers);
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
          disableRipple
          onClick={handleOpenCreate}
          disabled={isLoading || availableProjects.length === 0}
          className={`catalogAction ${styles.addButton}`}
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
        <Box className="loadingIndicator">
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
              <CvProjectRow
                key={item.id}
                item={item}
                handleOpenUpdate={handleOpenUpdate}
                handleOpenMenu={handleOpenMenu}
              />
            ))
          )}
        </Box>
      )}

      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleCloseMenu}>
        <MenuItem onClick={handleDelete}>{t("delete")}</MenuItem>
      </Menu>

      {isDialogOpen && (
        <CvProjectDialog
          key={`${dialogMode}-${selectedProject?.id ?? "new"}`}
          open={isDialogOpen}
          mode={dialogMode}
          availableProjects={availableProjects}
          project={selectedProject}
          onClose={handleCloseDialog}
          onSubmit={handleSubmit}
        />
      )}
    </Box>
  );
}
