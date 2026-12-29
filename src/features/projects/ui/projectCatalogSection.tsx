"use client";

import {
  Alert,
  Box,
  Button,
  ButtonBase,
  CircularProgress,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import { useTranslations } from "next-intl";

import { ProjectDialog } from "../components/projectDialog/projectDialog";
import { useProjectDelete } from "../model/useProjectDelete";
import { useProjectDeleteDialog } from "../model/useProjectDeleteDialog";
import { useProjectDialog } from "../model/useProjectDialog";
import { useProjectSelection } from "../model/useProjectSelection";
import { useProjectSubmit } from "../model/useProjectSubmit";
import { useProjectsData } from "../model/useProjectsData";
import { useProjectsView, type ProjectSortField } from "../model/useProjectsView";
import { ProjectCard } from "./ProjectCard";
import { ProjectDeleteDialog } from "./ProjectDeleteDialog";

import styles from "./projectCatalogSection.module.css";

export function ProjectCatalogSection() {
  const t = useTranslations("Projects");
  const sortText = useTranslations("cvs");

  const { projects, isLoading, error, loadProjects, setError } = useProjectsData();
  const { displayedProjects, searchQuery, setSearchQuery, sort, handleSort } =
    useProjectsView(projects);

  const sortFields: { field: ProjectSortField; label: string }[] = [
    { field: "name", label: t("name") },
    { field: "internal_name", label: t("internalName") },
    { field: "domain", label: t("domain") },
    { field: "start_date", label: t("startDate") },
    { field: "end_date", label: t("endDate") },
  ];

  const {
    selectedProjectIds,
    selectedProjects,
    hasSelectedProjects,
    handleToggleProject,
    clearSelection,
  } = useProjectSelection(projects);

  const {
    selectedProject,
    isProjectDialogOpen,
    dialogMode,
    handleOpenCreateDialog,
    handleOpenUpdateDialog,
    handleCloseProjectDialog,
    closeAfterSubmit,
  } = useProjectDialog();

  const { isSaving, handleSubmitProject } = useProjectSubmit({
    dialogMode,
    selectedProject,
    loadProjects,
    closeAfterSubmit,
    setError,
  });

  const { isDeleteDialogOpen, handleOpenDeleteDialog, handleCloseDeleteDialog, closeAfterDelete } =
    useProjectDeleteDialog();

  const { isDeleting, handleDeleteSelected } = useProjectDelete({
    selectedProjectIds,
    clearSelection,
    closeAfterDelete,
    loadProjects,
    setError,
  });

  return (
    <Box className={styles.catalogPage}>
      <Box className={styles.content}>
        <Typography className="pageTitle">{t("catalogTitle")}</Typography>

        {error && (
          <Alert severity="error" className={styles.error}>
            {t(error as "loadError" | "saveError" | "deleteError")}
          </Alert>
        )}

        <Box className={styles.toolbar}>
          <TextField
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={t("search")}
            size="small"
            className={styles.searchField}
            slotProps={{
              input: {
                startAdornment: <SearchIcon className={styles.searchIcon} />,
              },
            }}
          />

          <Button
            disableRipple
            variant="text"
            startIcon={<AddIcon />}
            onClick={handleOpenCreateDialog}
            disabled={isLoading || isSaving || isDeleting}
            className={`catalogAction ${styles.addButton}`}
          >
            {t("addProject")}
          </Button>
        </Box>

        <Box
          role="group"
          aria-label={t("sortProjects")}
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            columnGap: "var(--spacing-lg)",
            rowGap: "var(--spacing-xs)",
          }}
        >
          {sortFields.map(({ field, label }) => {
            const direction = sort?.field === field ? sort.direction : undefined;

            return (
              <ButtonBase
                key={field}
                onClick={() => handleSort(field)}
                disableRipple
                aria-pressed={Boolean(direction)}
                aria-label={
                  direction
                    ? `${label}, ${sortText(
                        direction === "asc" ? "sortAscending" : "sortDescending",
                      )}`
                    : label
                }
                sx={{
                  justifyContent: "flex-start",
                  gap: "var(--spacing-5)",
                  minHeight: "var(--size-32)",
                  color: direction ? "var(--color-text-primary)" : "var(--color-text-secondary)",
                  fontSize: "var(--font-size-small)",
                  fontWeight: "var(--font-weight-medium)",
                }}
              >
                {label}
                <ArrowUpwardIcon
                  aria-hidden="true"
                  fontSize="inherit"
                  sx={{
                    width: "var(--size-15)",
                    height: "var(--size-15)",
                    flexShrink: 0,
                    visibility: direction ? "visible" : "hidden",
                    transform: direction === "desc" ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s ease",
                  }}
                />
              </ButtonBase>
            );
          })}
        </Box>

        {isLoading ? (
          <Box className={styles.loader}>
            <CircularProgress />
          </Box>
        ) : displayedProjects.length === 0 ? (
          <Typography className={styles.empty}>
            {searchQuery.trim() ? t("noSearchResults") : t("emptyProjects")}
          </Typography>
        ) : (
          <Box className={styles.projectList}>
            {displayedProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isSelected={selectedProjectIds.includes(project.id)}
                isDeleting={isDeleting}
                isSaving={isSaving}
                handleToggleProject={handleToggleProject}
                handleOpenUpdateDialog={handleOpenUpdateDialog}
              />
            ))}
          </Box>
        )}

        <Box className={styles.actions}>
          {hasSelectedProjects && (
            <Button
              variant="contained"
              startIcon={
                isDeleting ? <CircularProgress size={18} color="inherit" /> : <DeleteIcon />
              }
              onClick={() => handleOpenDeleteDialog(hasSelectedProjects)}
              disabled={isDeleting || isLoading}
              className={styles.deleteButton}
            >
              {t("removeSelected")}
              <span className={styles.deleteCount}>{selectedProjectIds.length}</span>
            </Button>
          )}
        </Box>
      </Box>

      <ProjectDialog
        open={isProjectDialogOpen}
        mode={dialogMode}
        project={selectedProject}
        onClose={() => handleCloseProjectDialog(isSaving)}
        onSubmit={handleSubmitProject}
      />

      <ProjectDeleteDialog
        selectedProjects={selectedProjects}
        isDeleteDialogOpen={isDeleteDialogOpen}
        handleCloseDeleteDialog={handleCloseDeleteDialog}
        handleDeleteSelected={handleDeleteSelected}
        isDeleting={isDeleting}
      />
    </Box>
  );
}
