"use client";

import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  ButtonBase,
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
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useLocale, useTranslations } from "next-intl";

import { deleteLanguage, updateLanguage } from "../api/languages.api";
import type { LanguageCatalogItem } from "../api/languages.api.type";
import { useLanguagesData } from "../model/useLanguagesData";
import { useLanguageForm } from "../model/useLanguageForm";
import { useLanguageCreate } from "../model/useLanguageCreate";
import { LanguageCreateDialog } from "./LanguageCreateDialog";

import styles from "./languageCatalogSection.module.css";

const columns = "minmax(0, 1fr) minmax(0, 1fr) minmax(0, 0.55fr) 32px";

export function LanguageCatalogSection() {
  const t = useTranslations("Languages");
  const actionsText = useTranslations("Positions");
  const locale = useLocale();
  const [search, setSearch] = useState("");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [menu, setMenu] = useState<{
    anchor: HTMLElement;
    language: LanguageCatalogItem;
  } | null>(null);
  const [action, setAction] = useState<{
    mode: "edit" | "delete";
    language: LanguageCatalogItem;
  } | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [actionError, setActionError] = useState("");

  const {
    data: { languages, isLoading, error },
    handlers: { setLanguages, setError },
  } = useLanguagesData();

  const form = useLanguageForm({ setError });

  const create = useLanguageCreate({
    languageName: form.state.languageName,
    nativeName: form.state.nativeName,
    iso2: form.state.iso2,
    setLanguages,
    setError,
    onSuccess: form.handlers.handleCloseAddDialog,
  });

  const query = search.trim().toLocaleLowerCase(locale);
  const visibleLanguages = languages
    .filter((language) => language.name.toLocaleLowerCase(locale).includes(query))
    .sort((a, b) => a.name.localeCompare(b.name, locale) * (sortDirection === "asc" ? 1 : -1));

  const editing = action?.mode === "edit";
  const canSave = Boolean(
    action?.language.name.trim() &&
    action.language.native_name.trim() &&
    /^[a-z]{2}$/i.test(action.language.iso2.trim()),
  );

  function openFromMenu(mode: "edit" | "delete") {
    if (!menu) return;

    setActionError("");
    setAction({ mode, language: { ...menu.language } });
    setMenu(null);
  }

  function changeField(field: "name" | "native_name" | "iso2", value: string) {
    setAction((previous) =>
      previous ? { ...previous, language: { ...previous.language, [field]: value } } : null,
    );
  }

  function closeAction() {
    if (!isSaving) setAction(null);
  }

  async function confirmAction() {
    if (!action || isSaving || (editing && !canSave)) return;

    const { id, name, native_name, iso2 } = action.language;
    setIsSaving(true);
    setActionError("");

    try {
      if (action.mode === "edit") {
        const updated = await updateLanguage(id, {
          name: name.trim(),
          native_name: native_name.trim(),
          iso2: iso2.trim().toLowerCase(),
        });
        setLanguages((previous) => previous.map((item) => (item.id === id ? updated : item)));
      } else {
        await deleteLanguage(id);
        setLanguages((previous) => previous.filter((item) => item.id !== id));
      }

      setAction(null);
    } catch (requestError) {
      setActionError(requestError instanceof Error ? requestError.message : t("confirm"));
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Box className={styles.catalogPage}>
      <Box className={styles.content}>
        <Typography className="pageTitle">{t("catalogTitle")}</Typography>

        {error === "saveError" && (
          <Typography role="alert" className={styles.error}>
            {t("saveError")}
          </Typography>
        )}

        <Box className={styles.toolbar}>
          <TextField
            size="small"
            className={styles.search}
            placeholder={t("searchCatalog")}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            slotProps={{ htmlInput: { "aria-label": t("searchCatalog") } }}
          />

          <Button
            disableRipple
            variant="text"
            startIcon={<AddIcon />}
            onClick={form.handlers.handleOpenAddDialog}
            className={`catalogAction ${styles.createButton}`}
            disabled={isSaving}
          >
            {t("add")}
          </Button>
        </Box>

        <Box className={styles.tableWrapper}>
          <Box className={styles.table}>
            <Box
              className={`${styles.tableRow} ${styles.tableHeader}`}
              style={{ gridTemplateColumns: columns }}
            >
              <ButtonBase
                className={`${styles.headerCell} ${styles.sortHeader}`}
                onClick={() => setSortDirection((value) => (value === "asc" ? "desc" : "asc"))}
                disableRipple
              >
                {t("language")}
                <ArrowUpwardIcon
                  className={`${styles.sortIcon} ${
                    sortDirection === "desc" ? styles.sortIconDescending : ""
                  }`}
                  fontSize="inherit"
                  aria-hidden="true"
                />
              </ButtonBase>

              <Typography className={styles.headerCell}>{t("nativeName")}</Typography>
              <Typography className={`${styles.headerCell} ${styles.codeHeader}`}>
                {t("iso2")}
              </Typography>
              <Box />
            </Box>

            {isLoading ? (
              <Box className={styles.loader}>
                <CircularProgress />
              </Box>
            ) : error === "loadError" ? (
              <Typography className={styles.empty}>{t("loadError")}</Typography>
            ) : visibleLanguages.length === 0 ? (
              <Typography className={styles.empty}>
                {t(query ? "noCatalogResults" : "empty")}
              </Typography>
            ) : (
              visibleLanguages.map((language) => (
                <Box
                  key={language.id}
                  className={styles.tableRow}
                  style={{ gridTemplateColumns: columns, cursor: "default" }}
                >
                  <Typography className={styles.languageName}>{language.name}</Typography>
                  <Typography className={styles.nativeName}>{language.native_name}</Typography>

                  <Box className={styles.codeCell}>
                    <Typography className={styles.iso2}>{language.iso2.toUpperCase()}</Typography>
                  </Box>

                  <IconButton
                    size="small"
                    aria-label={`${actionsText("actions")}: ${language.name}`}
                    aria-haspopup="menu"
                    aria-expanded={menu?.language.id === language.id}
                    onClick={(event) => setMenu({ anchor: event.currentTarget, language })}
                    sx={{ justifySelf: "end", color: "var(--color-text-secondary)" }}
                  >
                    <MoreVertIcon fontSize="small" />
                  </IconButton>
                </Box>
              ))
            )}
          </Box>
        </Box>
      </Box>

      <Menu anchorEl={menu?.anchor} open={Boolean(menu)} onClose={() => setMenu(null)}>
        <MenuItem onClick={() => openFromMenu("edit")}>
          <EditIcon fontSize="small" sx={{ marginInlineEnd: "var(--spacing-md)" }} />
          {actionsText("edit")}
        </MenuItem>
        <MenuItem onClick={() => openFromMenu("delete")}>
          <DeleteIcon fontSize="small" sx={{ marginInlineEnd: "var(--spacing-md)" }} />
          {t("removeSelected")}
        </MenuItem>
      </Menu>

      <Dialog
        open={Boolean(action)}
        onClose={closeAction}
        fullWidth
        maxWidth="xs"
        classes={{ paper: styles.dialog }}
        aria-labelledby="language-action-title"
      >
        <DialogTitle id="language-action-title" className={styles.dialogTitle}>
          {editing ? t("update") : t("removeSelected")}
        </DialogTitle>

        <Box
          component="form"
          onSubmit={(event) => {
            event.preventDefault();
            void confirmAction();
          }}
        >
          <DialogContent className={styles.dialogContent}>
            {actionError && <Alert severity="error">{actionError}</Alert>}

            {editing && action ? (
              <>
                <TextField
                  fullWidth
                  autoFocus
                  disabled={isSaving}
                  label={t("language")}
                  value={action.language.name}
                  onChange={(event) => changeField("name", event.target.value)}
                />
                <TextField
                  fullWidth
                  disabled={isSaving}
                  label={t("nativeName")}
                  value={action.language.native_name}
                  onChange={(event) => changeField("native_name", event.target.value)}
                />
                <TextField
                  fullWidth
                  disabled={isSaving}
                  label={t("iso2")}
                  value={action.language.iso2}
                  onChange={(event) =>
                    changeField("iso2", event.target.value.replace(/[^a-z]/gi, "").slice(0, 2))
                  }
                  slotProps={{ htmlInput: { maxLength: 2 } }}
                />
              </>
            ) : (
              <Typography>{action?.language.name}</Typography>
            )}
          </DialogContent>

          <DialogActions className={styles.modalActions}>
            <Button
              type="button"
              variant="outlined"
              onClick={closeAction}
              disabled={isSaving}
              className={styles.cancelButton}
            >
              {t("cancel")}
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={isSaving || !action || (editing && !canSave)}
              className={styles.confirmButton}
            >
              {isSaving ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                t(editing ? "confirm" : "removeSelected")
              )}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      <LanguageCreateDialog form={form} create={create} />
    </Box>
  );
}
