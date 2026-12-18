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

import { usePositionCatalog } from "../model/usePositionCatalog";

import styles from "./positionCatalogSection.module.css";

type SortOrder = "asc" | "desc";

export function PositionCatalogSection() {
  const t = useTranslations("Positions");
  const locale = useLocale();

  const {
    positions,
    positionName,
    positionToDelete,
    isAddDialogOpen,
    isEditDialogOpen,
    isDeleteDialogOpen,
    isLoading,
    isSaving,
    isDeleting,
    error,
    canSave,
    setPositionName,
    handleOpenAddDialog,
    handleCloseAddDialog,
    handleAddPosition,
    handleOpenEditDialog,
    handleCloseEditDialog,
    handleUpdatePosition,
    handleOpenDeleteDialog,
    handleCloseDeleteDialog,
    handleDeletePosition,
  } = usePositionCatalog();

  const [search, setSearch] = useState("");
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [menuPositionId, setMenuPositionId] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  const filteredPositions = useMemo(() => {
    const value = search.trim().toLowerCase();

    return positions
      .filter((position) => position.name.toLowerCase().includes(value))
      .sort((a, b) => {
        const result = a.name.localeCompare(b.name, locale, {
          sensitivity: "base",
          numeric: true,
        });

        return sortOrder === "asc" ? result : -result;
      });
  }, [positions, search, sortOrder, locale]);

  const handleOpenMenu = (event: MouseEvent<HTMLElement>, positionId: string) => {
    setMenuAnchor(event.currentTarget);
    setMenuPositionId(positionId);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
    setMenuPositionId("");
  };

  const handleEditFromMenu = () => {
    const position = positions.find((item) => item.id === menuPositionId);

    handleCloseMenu();

    if (position) {
      handleOpenEditDialog(position);
    }
  };

  const handleDeleteFromMenu = () => {
    const position = positions.find((item) => item.id === menuPositionId);

    handleCloseMenu();

    if (position) {
      handleOpenDeleteDialog(position);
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
            {t("addPosition").toUpperCase()}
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
                  {t("positionName")}
                  <span>{sortOrder === "asc" ? "↑" : "↓"}</span>
                </Button>

                <Typography className={styles.headerCell}>{t("employeesCount")}</Typography>

                <Box />
              </Box>

              {filteredPositions.length === 0 ? (
                <Typography className={styles.empty}>
                  {search ? t("noResults") : t("empty")}
                </Typography>
              ) : (
                filteredPositions.map((position) => (
                  <Box key={position.id} className={styles.tableRow}>
                    <Typography className={styles.cellName}>{position.name}</Typography>

                    <Typography className={styles.cell}>{position._count.users}</Typography>

                    <Box className={styles.rowActions}>
                      <IconButton
                        onClick={(event) => handleOpenMenu(event, position.id)}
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
        <DialogTitle className={styles.dialogTitle}>{t("addPosition")}</DialogTitle>

        <DialogContent className={styles.dialogContent}>
          <TextField
            fullWidth
            autoFocus
            label={t("positionName")}
            value={positionName}
            onChange={(event) => setPositionName(event.target.value)}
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
            onClick={handleAddPosition}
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
        <DialogTitle className={styles.dialogTitle}>{t("editPosition")}</DialogTitle>

        <DialogContent className={styles.dialogContent}>
          <TextField
            fullWidth
            autoFocus
            label={t("positionName")}
            value={positionName}
            onChange={(event) => setPositionName(event.target.value)}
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
            onClick={handleUpdatePosition}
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
        <DialogTitle className={styles.dialogTitle}>{t("deletePositionTitle")}</DialogTitle>

        <DialogContent className={styles.dialogContent}>
          <Typography>
            {t("deletePositionMessage", {
              name: positionToDelete?.name ?? "",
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
            onClick={handleDeletePosition}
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
