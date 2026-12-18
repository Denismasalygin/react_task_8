"use client";

import { useState, type MouseEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

import {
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
  Paper,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import { useAuthStore } from "@/features/auth/model/auth.store";

import { CreateCvDialog } from "./create-cv-dialog/createCvDialog";
import { useCvsSection } from "../model/useCvsSection";
import type { CvFormValues } from "../model/cvs.types";

import styles from "./cvsSection.module.css";

export function CvsSection() {
  const t = useTranslations("cvs");
  const locale = useLocale();
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const employeeEmail = user?.email ?? "";

  const {
    cvs,
    searchQuery,
    sortDirection,
    isCreateModalOpen,
    isDeleteModalOpen,
    isLoading,
    error,
    setSearchQuery,
    handleSort,
    handleOpenCreateModal,
    handleCloseCreateModal,
    handleCreateCv,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleDeleteCv,
  } = useCvsSection(employeeEmail);

  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [menuCvId, setMenuCvId] = useState<string | null>(null);
  const [notification, setNotification] = useState("");

  const handleOpenMenu = (event: MouseEvent<HTMLElement>, cvId: string) => {
    event.stopPropagation();
    setMenuAnchor(event.currentTarget);
    setMenuCvId(cvId);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
    setMenuCvId(null);
  };

  const handleSelectDelete = () => {
    if (!menuCvId) return;

    handleOpenDeleteModal(menuCvId);
    handleCloseMenu();
  };

  const handleCreate = async (values: CvFormValues) => {
    try {
      await handleCreateCv(values);
      setNotification(t("createSuccess"));
    } catch (error) {
      setNotification(error instanceof Error ? error.message : "Failed to create CV");
    }
  };

  const handleDelete = async () => {
    try {
      await handleDeleteCv();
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
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            size="small"
            fullWidth
            slotProps={{
              input: {
                startAdornment: <SearchIcon className={styles.searchIcon} />,
              },
            }}
          />

          <Button
            onClick={handleOpenCreateModal}
            className={styles.createButton}
            startIcon={<AddIcon />}
          >
            <span className={styles.createLabel}>{t("create")}</span>
          </Button>
        </Box>

        <Paper className={styles.tableContainer} elevation={0}>
          <Table className={styles.table}>
            <TableHead>
              <TableRow className={styles.tableHeadRow}>
                <TableCell className={styles.nameColumn}>
                  <Button
                    onClick={() => handleSort("name")}
                    className={styles.sortButton}
                    endIcon={
                      sortDirection === "asc" ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />
                    }
                  >
                    {t("name")}
                  </Button>
                </TableCell>

                <TableCell className={styles.educationColumn}>{t("education")}</TableCell>

                <TableCell className={styles.employeeColumn}>{t("employer")}</TableCell>

                <TableCell className={styles.actionsColumn} />
              </TableRow>
            </TableHead>

            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={4} className={styles.emptyCell}>
                    <CircularProgress size={24} />
                  </TableCell>
                </TableRow>
              ) : error && cvs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className={styles.emptyCell}>
                    {error}
                  </TableCell>
                </TableRow>
              ) : (
                <>
                  {cvs.map((cv) => (
                    <TableRow
                      key={cv.id}
                      hover
                      className={styles.tableRow}
                      onClick={() => handleOpenCv(cv.id)}
                    >
                      <TableCell className={styles.nameCell}>
                        <Typography className={styles.cvName}>{cv.name}</Typography>

                        {cv.description && (
                          <Typography className={styles.cvDescription}>{cv.description}</Typography>
                        )}
                      </TableCell>

                      <TableCell className={styles.educationCell}>{cv.education || "—"}</TableCell>

                      <TableCell className={styles.employeeCell}>{cv.employeeEmail}</TableCell>

                      <TableCell className={styles.actionsCell}>
                        <IconButton
                          onClick={(event) => handleOpenMenu(event, cv.id)}
                          className={styles.menuButton}
                          aria-label={t("actions")}
                        >
                          <MoreVertIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}

                  {cvs.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4} className={styles.emptyCell}>
                        {t("empty")}
                      </TableCell>
                    </TableRow>
                  )}
                </>
              )}
            </TableBody>
          </Table>
        </Paper>
      </Box>

      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleCloseMenu}
        classes={{ paper: styles.menuPaper }}
      >
        <MenuItem onClick={handleSelectDelete} className={styles.deleteMenuItem}>
          {t("delete")}
        </MenuItem>
      </Menu>

      <CreateCvDialog
        open={isCreateModalOpen}
        onClose={handleCloseCreateModal}
        onSubmit={handleCreate}
      />

      <Dialog
        open={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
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
            onClick={handleCloseDeleteModal}
            className={styles.cancelButton}
          >
            {t("cancel")}
          </Button>

          <Button variant="contained" onClick={handleDelete} className={styles.deleteButton}>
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
