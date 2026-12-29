"use client";

import { useState } from "react";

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
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { useTranslations } from "next-intl";
import { useStaffCatalog, useStaffSearch, useStaffDialog } from "./useStaffCatalog";
import type { StaffMenu, StaffCatalogProps } from "./StaffCatalog.type";
import styles from "./StaffCatalog.module.css";

export function StaffCatalog({ entity, api }: StaffCatalogProps) {
  const t = useTranslations(`${entity}s`);
  const canManage = useAuthStore((state) => state.user?.role === "Admin");
  const { items, isLoading, failed, apply } = useStaffCatalog(api);
  const { filteredItems, search, setSearch, sortOrder, handleToggleSort } = useStaffSearch(items);
  const dialog = useStaffDialog(apply);
  const [menu, setMenu] = useState<StaffMenu | null>(null);

  function openFromMenu(mode: "edit" | "delete") {
    if (menu) dialog.open({ mode, item: menu.item });
    setMenu(null);
  }

  const deleting = dialog.action?.mode === "delete";
  const close = () => dialog.open(null);

  return (
    <Box className={styles.catalogPage}>
      <Box className={styles.content}>
        <Typography className="pageTitle">{t("catalogTitle")}</Typography>

        {failed && (
          <Alert severity="error" className={styles.error}>
            {t("loadError")}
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

          {canManage && (
            <Button
              disableRipple
              variant="text"
              startIcon={<AddIcon />}
              onClick={() => dialog.open({ mode: "add" })}
              className={`catalogAction ${styles.addButton}`}
              disabled={isLoading}
            >
              {t(`add${entity}`).toUpperCase()}
            </Button>
          )}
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
                  {t(entity === "Position" ? "positionName" : "departmentName")}
                  <ArrowUpwardIcon
                    fontSize="inherit"
                    aria-hidden="true"
                    sx={{
                      width: "var(--size-15)",
                      height: "var(--size-15)",
                      flexShrink: 0,
                      color: "var(--color-text-primary)",
                      transform: sortOrder === "desc" ? "rotate(180deg)" : "none",
                      transition: "transform 0.2s ease",
                    }}
                  />
                </Button>

                <Typography className={styles.headerCell}>{t("employeesCount")}</Typography>

                <Box />
              </Box>

              {filteredItems.length === 0 ? (
                <Typography className={styles.empty}>
                  {search ? t("noResults") : t("empty")}
                </Typography>
              ) : (
                filteredItems.map((item) => (
                  <Box key={item.id} className={styles.tableRow}>
                    <Typography className={styles.cellName}>{item.name}</Typography>

                    <Typography className={styles.cell}>{item._count.users}</Typography>

                    <Box className={styles.rowActions}>
                      {canManage && (
                        <IconButton
                          onClick={(event) => setMenu({ anchor: event.currentTarget, item })}
                          size="small"
                          aria-label={t("actions")}
                        >
                          <MoreVertIcon />
                        </IconButton>
                      )}
                    </Box>
                  </Box>
                ))
              )}
            </Box>
          </Box>
        )}
      </Box>

      {canManage && (
        <Menu anchorEl={menu?.anchor} open={Boolean(menu)} onClose={() => setMenu(null)}>
          <MenuItem onClick={() => openFromMenu("edit")}>
            <EditIcon fontSize="small" className={styles.menuIcon} />
            {t("edit")}
          </MenuItem>

          <MenuItem onClick={() => openFromMenu("delete")}>
            <DeleteIcon fontSize="small" className={styles.menuIcon} />
            {t("delete")}
          </MenuItem>
        </Menu>
      )}

      {canManage && (
        <Dialog
          open={!!dialog.action}
          onClose={close}
          fullWidth
          maxWidth="xs"
          classes={{ paper: styles.dialog }}
        >
          <DialogTitle className={styles.dialogTitle}>
            {t(deleting ? `delete${entity}Title` : `${dialog.action?.mode ?? "add"}${entity}`)}
          </DialogTitle>
          <DialogContent className={styles.dialogContent}>
            {dialog.error && <Alert severity="error">{t(dialog.error)}</Alert>}
            {dialog.action?.mode === "delete" ? (
              <Typography>
                {t(`delete${entity}Message`, { name: dialog.action.item.name })}
              </Typography>
            ) : (
              <TextField
                fullWidth
                autoFocus
                disabled={dialog.busy}
                label={t(entity === "Position" ? "positionName" : "departmentName")}
                value={dialog.name}
                onChange={(event) => dialog.setName(event.target.value)}
                className={styles.dialogField}
              />
            )}
          </DialogContent>
          <DialogActions className={styles.modalActions}>
            <Button
              variant="outlined"
              onClick={close}
              disabled={dialog.busy}
              className={styles.cancelButton}
            >
              {t("cancel")}
            </Button>
            <Button
              variant="contained"
              onClick={dialog.confirm}
              disabled={dialog.busy || (!deleting && !dialog.name.trim())}
              className={styles.confirmButton}
            >
              {dialog.busy ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                t(deleting ? "delete" : "confirm")
              )}
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
}
