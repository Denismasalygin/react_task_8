"use client";

import { useState, type MouseEvent } from "react";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Menu,
  MenuItem,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

import SearchIcon from "@mui/icons-material/Search";

import { useAuthStore } from "@/features/auth/model/auth.store";

import { CvTable } from "./CvTable";
import { CreateCvDialog } from "./create-cv-dialog/createCvDialog";

import { useCvsData } from "../model/useCvsData";
import { useCvsFilters } from "../model/useCvsFilters";
import { useCvsCreate } from "../model/useCvsCreate";
import { useCvsDelete } from "../model/useCvsDelete";

import type { CvFormValues, CvMenu } from "../model/cvs.type";

import styles from "./cvsSection.module.css";

export function CvsSection({ userId }: { userId?: string } = {}) {
  const t = useTranslations("cvs");
  const locale = useLocale();
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === "Admin";
  const canCreate = Boolean(user && !isAdmin && (!userId || user.id === userId));

  const data = useCvsData(userId);

  const filters = useCvsFilters(data.data.cvs);

  const create = useCvsCreate({
    mapCv: data.handlers.mapCv,
    setCvs: data.handlers.setCvs,
    setError: data.handlers.setError,
  });

  const remove = useCvsDelete({
    setCvs: data.handlers.setCvs,
    setError: data.handlers.setError,
  });

  const [menu, setMenu] = useState<CvMenu | null>(null);
  const [notification, setNotification] = useState("");

  const handleOpenMenu = (event: MouseEvent<HTMLElement>, cvId: string) => {
    event.stopPropagation();

    setMenu({ anchor: event.currentTarget, cvId });
  };
  function handleSelectDelete() {
    if (menu) remove.handleOpenDeleteModal(menu.cvId);
    setMenu(null);
  }
  const handleCreate = async (values: CvFormValues) => {
    try {
      await create.handleCreateCv(values);
      setNotification(t("createSuccess"));
      return true;
    } catch (error) {
      setNotification(error instanceof Error ? error.message : "Failed to create CV");
      return false;
    }
  };

  const handleDelete = async () => {
    try {
      await remove.handleDeleteCv();
      setNotification(t("deleteSuccess"));
    } catch (error) {
      setNotification(error instanceof Error ? error.message : "Failed to delete CV");
    }
  };

  const handleOpenCv = (cvId: string) => {
    router.push(`/${locale}/cvs/${cvId}/details`);
  };

  return (
    <Box className={styles.cvsPage}>
      <Box className={styles.content}>
        <Typography className="pageTitle">{t("title")}</Typography>

        <Box className={styles.toolbar}>
          <TextField
            className={styles.searchField}
            placeholder={t("search")}
            value={filters.state.searchQuery}
            onChange={(event) => filters.handlers.setSearchQuery(event.target.value)}
            size="small"
            fullWidth
            slotProps={{
              input: {
                startAdornment: <SearchIcon className={styles.searchIcon} />,
              },
            }}
          />

          {canCreate && (
            <Button
              disableRipple
              onClick={create.handleOpenCreateModal}
              aria-label={t("create")}
              className={`catalogAction ${styles.createButton}`}
              startIcon={<AddIcon />}
            >
              <span className={styles.createLabel}>{t("create")}</span>
            </Button>
          )}
        </Box>

        <CvTable
          filters={filters}
          isLoading={data.data.isLoading}
          error={data.data.error}
          handleOpenCv={handleOpenCv}
          handleOpenMenu={handleOpenMenu}
          canManage={(ownerId) => isAdmin || user?.id === ownerId}
        />
      </Box>

      <Menu
        anchorEl={menu?.anchor}
        open={Boolean(menu)}
        onClose={() => setMenu(null)}
        classes={{ paper: styles.menuPaper }}
      >
        <MenuItem onClick={handleSelectDelete} className={styles.deleteMenuItem}>
          {t("delete")}
        </MenuItem>
      </Menu>

      <CreateCvDialog
        open={create.isCreateModalOpen}
        onClose={create.handleCloseCreateModal}
        onSubmit={handleCreate}
      />

      <Dialog
        open={remove.isDeleteModalOpen}
        onClose={remove.isDeleting ? undefined : remove.handleCloseDeleteModal}
        fullWidth
        maxWidth="xs"
        classes={{ paper: styles.dialog }}
      >
        <DialogTitle className={styles.dialogTitle}>{t("deleteTitle")}</DialogTitle>

        <DialogContent className={styles.deleteDialogContent}>
          <Typography>{t("deleteConfirmation")}</Typography>
        </DialogContent>

        <DialogActions className={styles.dialogActions}>
          <Button
            variant="outlined"
            disabled={remove.isDeleting}
            onClick={remove.handleCloseDeleteModal}
            className={styles.cancelButton}
          >
            {t("cancel")}
          </Button>

          <Button
            variant="contained"
            disabled={remove.isDeleting}
            onClick={handleDelete}
            className={styles.deleteButton}
          >
            {t("delete")}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(notification)}
        autoHideDuration={3000}
        message={notification}
        onClose={() => setNotification("")}
      />
    </Box>
  );
}
