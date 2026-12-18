"use client";

import {
  Box,
  Button,
  ButtonBase,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTranslations } from "next-intl";

import { useLanguageCatalog } from "../model/useLanguageCatalog";

import styles from "./languageCatalogSection.module.css";

export function LanguageCatalogSection() {
  const t = useTranslations("Languages");

  const {
    languages,
    isLoading,
    isSaving,
    isDeleting,
    error,
    isAddDialogOpen,
    languageName,
    nativeName,
    iso2,
    selectedLanguages,
    hasSelectedLanguages,
    canAdd,
    handleOpenAddDialog,
    handleCloseAddDialog,
    handleAddLanguage,
    handleToggleLanguage,
    handleDeleteSelected,
    setLanguageName,
    setNativeName,
    setIso2,
  } = useLanguageCatalog();

  return (
    <Box className={styles.catalogPage}>
      <Box className={styles.content}>
        <Box className={styles.pageHeader}>
          <Typography className="pageTitle">{t("catalogTitle")}</Typography>

          <Box className={styles.headerActions}>
            {hasSelectedLanguages && (
              <Button
                variant="contained"
                startIcon={
                  isDeleting ? <CircularProgress size={18} color="inherit" /> : <DeleteIcon />
                }
                onClick={handleDeleteSelected}
                disabled={isDeleting}
                className={styles.deleteButton}
              >
                {t("removeSelected")}
                <span className={styles.deleteCount}>{selectedLanguages.length}</span>
              </Button>
            )}

            <Button
              variant="text"
              startIcon={<AddIcon />}
              onClick={handleOpenAddDialog}
              className={styles.addButton}
              disabled={isDeleting}
            >
              {t("add")}
            </Button>
          </Box>
        </Box>

        {error && error !== "loadError" && (
          <Typography className={styles.error}>
            {t(error as "saveError" | "deleteError")}
          </Typography>
        )}

        <Box className={styles.tableWrapper}>
          <Box className={styles.table}>
            <Box className={`${styles.tableRow} ${styles.tableHeader}`}>
              <Typography className={styles.headerCell}>{t("language")}</Typography>

              <Typography className={styles.headerCell}>{t("nativeName")}</Typography>

              <Typography className={`${styles.headerCell} ${styles.codeHeader}`}>
                {t("iso2")}
              </Typography>
            </Box>

            {isLoading ? (
              <Box className={styles.loader}>
                <CircularProgress />
              </Box>
            ) : error === "loadError" ? (
              <Typography className={styles.empty}>{t("loadError")}</Typography>
            ) : languages.length === 0 ? (
              <Typography className={styles.empty}>{t("empty")}</Typography>
            ) : (
              languages.map((language) => {
                const isSelected = selectedLanguages.includes(language.id);

                return (
                  <ButtonBase
                    key={language.id}
                    className={`${styles.tableRow} ${isSelected ? styles.selectedLanguage : ""}`}
                    onClick={() => handleToggleLanguage(language.id)}
                    disabled={isDeleting}
                    disableRipple
                  >
                    <Box className={styles.languageInfo}>
                      <Typography className={styles.languageName}>{language.name}</Typography>
                    </Box>

                    <Typography className={styles.nativeName}>{language.native_name}</Typography>

                    <Box className={styles.codeCell}>
                      <Typography className={styles.iso2}>{language.iso2.toUpperCase()}</Typography>
                    </Box>
                  </ButtonBase>
                );
              })
            )}
          </Box>
        </Box>
      </Box>

      <Dialog
        open={isAddDialogOpen}
        onClose={handleCloseAddDialog}
        fullWidth
        maxWidth="xs"
        classes={{ paper: styles.dialog }}
      >
        <DialogTitle className={styles.dialogTitle}>{t("add")}</DialogTitle>

        <DialogContent>
          <Box className={styles.dialogContent}>
            <TextField
              fullWidth
              label={t("language")}
              value={languageName}
              onChange={(event) => setLanguageName(event.target.value)}
            />

            <TextField
              fullWidth
              label={t("nativeName")}
              value={nativeName}
              onChange={(event) => setNativeName(event.target.value)}
            />

            <TextField
              fullWidth
              label={t("iso2")}
              value={iso2}
              onChange={(event) => setIso2(event.target.value.replace(/[^a-z]/gi, "").slice(0, 2))}
              slotProps={{
                htmlInput: {
                  maxLength: 2,
                },
              }}
            />
          </Box>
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
            onClick={handleAddLanguage}
            disabled={!canAdd || isSaving}
            className={styles.confirmButton}
          >
            {isSaving ? <CircularProgress size={20} color="inherit" /> : t("confirm")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
