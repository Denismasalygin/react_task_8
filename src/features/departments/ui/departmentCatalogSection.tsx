"use client";

import { useMemo, useState } from "react";
import type { MouseEvent } from "react";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

import { useLocale, useTranslations } from "next-intl";

import { useDepartmentCatalog } from "../model/useDepartmentCatalog";

import styles from "./departmentCatalogSection.module.css";

type SortOrder = "asc" | "desc";

export function DepartmentCatalogSection() {
  const t = useTranslations("Departments");
  const locale = useLocale();

  const {
    departments,
    departmentName,
    departmentToDelete,
    isAddDialogOpen,
    isEditDialogOpen,
    isDeleteDialogOpen,
    isLoading,
    isSaving,
    isDeleting,
    error,
    canSave,
    setDepartmentName,
    handleOpenAddDialog,
    handleCloseAddDialog,
    handleAddDepartment,
    handleOpenEditDialog,
    handleCloseEditDialog,
    handleUpdateDepartment,
    handleOpenDeleteDialog,
    handleCloseDeleteDialog,
    handleDeleteDepartment,
  } = useDepartmentCatalog();

  const [search, setSearch] = useState("");
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [menuDepartmentId, setMenuDepartmentId] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  const filteredDepartments = useMemo(() => {
    const value = search.trim().toLowerCase();

    return departments
      .filter((department) => department.name.toLowerCase().includes(value))
      .sort((a, b) => {
        const result = a.name.localeCompare(b.name, locale, {
          sensitivity: "base",
          numeric: true,
        });

        return sortOrder === "asc" ? result : -result;
      });
  }, [departments, search, sortOrder, locale]);

  const handleOpenMenu = (event: MouseEvent<HTMLElement>, departmentId: string) => {
    setMenuAnchor(event.currentTarget);
    setMenuDepartmentId(departmentId);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
    setMenuDepartmentId("");
  };

  const handleEditFromMenu = () => {
    const department = departments.find((item) => item.id === menuDepartmentId);

    handleCloseMenu();

    if (department) {
      handleOpenEditDialog(department);
    }
  };

  const handleDeleteFromMenu = () => {
    const department = departments.find((item) => item.id === menuDepartmentId);

    handleCloseMenu();

    if (department) {
      handleOpenDeleteDialog(department);
    }
  };

  const handleToggleSort = () => {
    setSortOrder((previous) => (previous === "asc" ? "desc" : "asc"));
  };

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
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("searchPlaceholder")}
            size="small"
            className={styles.search}
          />

          <Button
            variant="text"
            startIcon={<AddIcon />}
            onClick={handleOpenAddDialog}
            className={styles.addButton}
            disabled={isLoading}
          >
            {t("addDepartment").toUpperCase()}
          </Button>
        </Box>

        {isLoading ? (
          <Box className={styles.loader}>
            <CircularProgress />
          </Box>
        ) : (
          <Box className={styles.tableWrapper}>
            <Box className={styles.table}>
              <Box className={`${styles.tableRow} ${styles.tableHeader}`}>
                <Button className={styles.sortHeader} onClick={handleToggleSort} disableRipple>
                  {t("departmentName")}
                  <span>{sortOrder === "asc" ? "↑" : "↓"}</span>
                </Button>

                <Typography className={styles.headerCell}>{t("employeesCount")}</Typography>

                <Box />
              </Box>

              {filteredDepartments.length === 0 ? (
                <Typography className={styles.empty}>
                  {search ? t("noResults") : t("empty")}
                </Typography>
              ) : (
                filteredDepartments.map((department) => (
                  <Box key={department.id} className={styles.tableRow}>
                    <Typography className={styles.cellName}>{department.name}</Typography>

                    <Typography className={styles.cell}>{department._count.users}</Typography>

                    <Box className={styles.rowActions}>
                      <IconButton
                        onClick={(event) => handleOpenMenu(event, department.id)}
                        size="small"
                        aria-label={t("actions")}
                      >
                        <MoreVertIcon />
                      </IconButton>
                    </Box>
                  </Box>
                ))
              )}
            </Box>
          </Box>
        )}
      </Box>

      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleCloseMenu}>
        <MenuItem onClick={handleEditFromMenu}>
          <EditIcon fontSize="small" className={styles.menuIcon} />
          {t("edit")}
        </MenuItem>

        <MenuItem onClick={handleDeleteFromMenu}>
          <DeleteIcon fontSize="small" className={styles.menuIcon} />
          {t("delete")}
        </MenuItem>
      </Menu>

      <Dialog
        open={isAddDialogOpen}
        onClose={handleCloseAddDialog}
        fullWidth
        maxWidth="xs"
        classes={{ paper: styles.dialog }}
      >
        <DialogTitle className={styles.dialogTitle}>{t("addDepartment")}</DialogTitle>

        <DialogContent className={styles.dialogContent}>
          <TextField
            fullWidth
            autoFocus
            label={t("departmentName")}
            value={departmentName}
            onChange={(event) => setDepartmentName(event.target.value)}
            className={styles.dialogField}
          />
        </DialogContent>

        <DialogActions className={styles.modalActions}>
          <Button
            variant="outlined"
            onClick={handleCloseAddDialog}
            disabled={isSaving}
            className={styles.cancelButton}
          >
            {t("cancel")}
          </Button>

          <Button
            variant="contained"
            onClick={handleAddDepartment}
            disabled={!canSave || isSaving}
            className={styles.confirmButton}
          >
            {isSaving ? <CircularProgress size={20} color="inherit" /> : t("confirm")}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={isEditDialogOpen}
        onClose={handleCloseEditDialog}
        fullWidth
        maxWidth="xs"
        classes={{ paper: styles.dialog }}
      >
        <DialogTitle className={styles.dialogTitle}>{t("editDepartment")}</DialogTitle>

        <DialogContent className={styles.dialogContent}>
          <TextField
            fullWidth
            autoFocus
            label={t("departmentName")}
            value={departmentName}
            onChange={(event) => setDepartmentName(event.target.value)}
            className={styles.dialogField}
          />
        </DialogContent>

        <DialogActions className={styles.modalActions}>
          <Button
            variant="outlined"
            onClick={handleCloseEditDialog}
            disabled={isSaving}
            className={styles.cancelButton}
          >
            {t("cancel")}
          </Button>

          <Button
            variant="contained"
            onClick={handleUpdateDepartment}
            disabled={!canSave || isSaving}
            className={styles.confirmButton}
          >
            {isSaving ? <CircularProgress size={20} color="inherit" /> : t("confirm")}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={isDeleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        fullWidth
        maxWidth="xs"
        classes={{ paper: styles.dialog }}
      >
        <DialogTitle className={styles.dialogTitle}>{t("deleteDepartmentTitle")}</DialogTitle>

        <DialogContent className={styles.dialogContent}>
          <Typography>
            {t("deleteDepartmentMessage", {
              name: departmentToDelete?.name ?? "",
            })}
          </Typography>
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
            onClick={handleDeleteDepartment}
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
