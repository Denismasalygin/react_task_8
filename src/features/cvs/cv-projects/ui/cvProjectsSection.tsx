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

import type { CvProjectsSectionProps, CvProjectSortField } from "../model/cv-projects.type";

import { CvProjectDialog } from "../components/cv-project-dialog/cvProjectDialog";

import styles from "./cvProjectsSection.module.css";

import { CvProjectRow } from "./CvProjectRow";
const columns: CvProjectSortField[] = ["projectName", "domain", "startDate", "endDate"];

export function CvProjectsSection({
  cvId,
  isEditable,
  projects: initialProjects,
  onUpdated,
}: CvProjectsSectionProps) {
  const t = useTranslations("cvs");

  const { data, state, handlers } = useCvProjects(cvId, initialProjects, onUpdated);

  const { projects, availableProjects } = data;
  const { searchQuery, sort, isLoading, error } = state;
  const {
    setSearchQuery,
    handleSort,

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

        {isEditable && (
          <Button
            disableRipple
            onClick={handleOpenCreate}
            disabled={isLoading || availableProjects.length === 0}
            className={`catalogAction ${styles.addButton}`}
            startIcon={<AddIcon />}
          >
            <span className={styles.addLabel}>{t("addProject")}</span>
          </Button>
        )}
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
        <Box className={styles.tableScroll}>
          <Box className={styles.table}>
            <Box className={styles.tableHeader}>
              {columns.map((field) => {
                const direction = sort?.field === field ? sort.direction : null;
                const sortLabel = direction
                  ? t(direction === "asc" ? "sortAscending" : "sortDescending")
                  : null;

                return (
                  <button
                    key={field}
                    type="button"
                    className={styles.sortButton}
                    aria-pressed={direction !== null}
                    aria-label={sortLabel ? `${t(field)}: ${sortLabel}` : t(field)}
                    onClick={() => handleSort(field)}
                  >
                    {t(field)}
                    {direction && (
                      <ArrowDownwardIcon
                        aria-hidden="true"
                        className={direction === "asc" ? styles.sortAscending : undefined}
                      />
                    )}
                  </button>
                );
              })}

              <Box className={styles.menuColumn} />
            </Box>

            {projects.length === 0 ? (
              <Typography className={styles.empty}>{t("projectsEmpty")}</Typography>
            ) : (
              projects.map((item) => (
                <CvProjectRow
                  key={item.id}
                  item={item}
                  isEditable={isEditable}
                  handleOpenUpdate={handleOpenUpdate}
                  handleOpenMenu={handleOpenMenu}
                />
              ))
            )}
          </Box>
        </Box>
      )}

      <Menu
        anchorEl={menuAnchor}
        open={isEditable && Boolean(menuAnchor)}
        onClose={handleCloseMenu}
      >
        <MenuItem onClick={handleDelete}>{t("delete")}</MenuItem>
      </Menu>

      {isEditable && isDialogOpen && (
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
