"use client";
import { ProjectDeleteDialog } from "./ProjectDeleteDialog";

import { Alert, Box, Button, CircularProgress, TextField, Typography } from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";

import SearchIcon from "@mui/icons-material/Search";

import { useTranslations } from "next-intl";

import { ProjectDialog } from "../components/projectDialog/projectDialog";

import { useProjectsData } from "../model/useProjectsData";
import { useProjectsView } from "../model/useProjectsView";
import { useProjectSelection } from "../model/useProjectSelection";
import { useProjectDialog } from "../model/useProjectDialog";

import { useProjectSubmit } from "../model/useProjectSubmit";
import { useProjectDeleteDialog } from "../model/useProjectDeleteDialog";
import { useProjectDelete } from "../model/useProjectDelete";

import styles from "./projectCatalogSection.module.css";

import { ProjectCard } from "./ProjectCard";
export function ProjectCatalogSection() {
  const t = useTranslations("Projects");

  const { projects, isLoading, error, loadProjects, setError } = useProjectsData();

  const { displayedProjects, searchQuery, setSearchQuery } = useProjectsView(projects);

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
