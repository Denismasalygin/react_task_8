"use client";

import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";

import { useTranslations } from "next-intl";

import { useProjectCatalog } from "../model/useProjectCatalog";
import { ProjectDialog } from "../components/projectDialog/projectDialog";

import styles from "./projectCatalogSection.module.css";

export function ProjectCatalogSection() {
  const t = useTranslations("Projects");

  const {
    projects,
    selectedProjects,
    selectedProjectIds,
    selectedProject,
    searchQuery,
    dialogMode,
    isProjectDialogOpen,
    isDeleteDialogOpen,
    isLoading,
    isSaving,
    isDeleting,
    error,
    hasSelectedProjects,
    setSearchQuery,
    handleToggleProject,
    handleOpenCreateDialog,
    handleOpenUpdateDialog,
    handleCloseProjectDialog,
    handleSubmitProject,
    handleOpenDeleteDialog,
    handleCloseDeleteDialog,
    handleDeleteSelected,
  } = useProjectCatalog();

  return (
    <Box className={styles.catalogPage}>
      <Box className={styles.content}>
        <Typography className={styles.title}>{t("catalogTitle")}</Typography>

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
            variant="outlined"
            startIcon={<AddIcon />}
            onClick={handleOpenCreateDialog}
            disabled={isLoading || isSaving || isDeleting}
            className={styles.addButton}
          >
            {t("addProject")}
          </Button>
        </Box>

        {isLoading ? (
          <Box className={styles.loader}>
            <CircularProgress />
          </Box>
        ) : projects.length === 0 ? (
          <Typography className={styles.empty}>
            {searchQuery.trim() ? t("noSearchResults") : t("emptyProjects")}
          </Typography>
        ) : (
          <Box className={styles.projectList}>
            {projects.map((project) => {
              const isSelected = selectedProjectIds.includes(project.id);

              return (
                <Box
                  key={project.id}
                  className={`${styles.projectCard} ${isSelected ? styles.selectedProject : ""}`}
                >
                  <Checkbox
                    checked={isSelected}
                    onChange={() => handleToggleProject(project.id)}
                    disabled={isDeleting}
                    size="small"
                    className={styles.checkbox}
                  />

                  <Box className={styles.projectInfo}>
                    <Typography className={styles.projectName}>{project.name}</Typography>

                    <Typography className={styles.internalName}>{project.internal_name}</Typography>

                    <Typography className={styles.domain}>{project.domain}</Typography>

                    <Typography className={styles.description}>{project.description}</Typography>

                    <Typography className={styles.dates}>
                      {project.start_date.slice(0, 10)}
                      {" — "}
                      {project.end_date ? project.end_date.slice(0, 10) : t("present")}
                    </Typography>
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
            })}
          </Box>
        )}

        <Box className={styles.actions}>
          {hasSelectedProjects && (
            <Button
              variant="contained"
              startIcon={
                isDeleting ? <CircularProgress size={18} color="inherit" /> : <DeleteIcon />
              }
              onClick={handleOpenDeleteDialog}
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
        onClose={handleCloseProjectDialog}
        onSubmit={handleSubmitProject}
      />

      <Dialog
        open={isDeleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        fullWidth
        maxWidth="sm"
        classes={{ paper: styles.dialog }}
      >
        <DialogTitle className={styles.dialogTitle}>{t("deleteProjectTitle")}</DialogTitle>

        <DialogContent>
          <Typography className={styles.deleteMessage}>
            {selectedProjects.length === 1
              ? t("deleteProjectMessage", {
                  name: selectedProjects[0].name,
                })
              : t("deleteProjectsMessage", {
                  count: selectedProjects.length,
                })}
          </Typography>

          <Box className={styles.deleteList}>
            {selectedProjects.map((project) => (
              <Typography key={project.id} className={styles.deleteItem}>
                • {project.name}
              </Typography>
            ))}
          </Box>
        </DialogContent>

        <DialogActions className={styles.modalActions}>
          <Button
            variant="outlined"
            onClick={handleCloseDeleteDialog}
            disabled={isDeleting}
            className={styles.cancelButton}
          >
            {t("cancel")}
          </Button>

          <Button
            variant="contained"
            onClick={handleDeleteSelected}
            disabled={isDeleting}
            className={styles.confirmButton}
          >
            {isDeleting ? <CircularProgress size={20} color="inherit" /> : t("delete")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
