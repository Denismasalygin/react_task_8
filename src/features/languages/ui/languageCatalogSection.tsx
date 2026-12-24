"use client";
import { LanguageCreateDialog } from "./LanguageCreateDialog";

import { useState } from "react";
import {
  Box,
  Button,
  ButtonBase,
  CircularProgress,
  TableSortLabel,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { useLocale, useTranslations } from "next-intl";

import { useLanguagesData } from "../model/useLanguagesData";
import { useLanguageForm } from "../model/useLanguageForm";
import { useLanguageCreate } from "../model/useLanguageCreate";
import { useLanguageDelete } from "../model/useLanguageDelete";

import styles from "./languageCatalogSection.module.css";

export function LanguageCatalogSection() {
  const t = useTranslations("Languages");
  const locale = useLocale();
  const [search, setSearch] = useState("");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const data = useLanguagesData();

  const form = useLanguageForm({
    setError: data.handlers.setError,
  });

  const create = useLanguageCreate({
    languageName: form.state.languageName,
    nativeName: form.state.nativeName,
    iso2: form.state.iso2,
    setLanguages: data.handlers.setLanguages,
    setError: data.handlers.setError,
    onSuccess: form.handlers.handleCloseAddDialog,
  });

  const deletion = useLanguageDelete({
    setLanguages: data.handlers.setLanguages,
    setError: data.handlers.setError,
    loadLanguages: data.handlers.loadLanguages,
  });

  const { languages, isLoading, error } = data.data;
  const query = search.trim().toLocaleLowerCase(locale);
  const visibleLanguages = languages
    .filter((language) => language.name.toLocaleLowerCase(locale).includes(query))
    .sort((a, b) => a.name.localeCompare(b.name, locale) * (sortDirection === "asc" ? 1 : -1));
  const { selectedLanguages, isDeleting } = deletion.state;
  const { hasSelectedLanguages } = deletion.data;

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
                onClick={deletion.handlers.handleDeleteSelected}
                disabled={isDeleting}
                className={styles.deleteButton}
              >
                {t("removeSelected")}
                <span className={styles.deleteCount}>{selectedLanguages.length}</span>
              </Button>
            )}

            <Button
              disableRipple
              variant="text"
              startIcon={<AddIcon />}
              onClick={form.handlers.handleOpenAddDialog}
              className="catalogAction"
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

        <TextField
          size="small"
          className={styles.search}
          placeholder={t("searchCatalog")}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          slotProps={{ htmlInput: { "aria-label": t("searchCatalog") } }}
        />

        <Box className={styles.tableWrapper}>
          <Box className={styles.table}>
            <Box className={`${styles.tableRow} ${styles.tableHeader}`}>
              <TableSortLabel
                active
                direction={sortDirection}
                className={styles.headerCell}
                onClick={() => setSortDirection((value) => (value === "asc" ? "desc" : "asc"))}
              >
                {t("language")}
              </TableSortLabel>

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
            ) : visibleLanguages.length === 0 ? (
              <Typography className={styles.empty}>
                {t(query ? "noCatalogResults" : "empty")}
              </Typography>
            ) : (
              visibleLanguages.map((language) => {
                const isSelected = selectedLanguages.includes(language.id);

                return (
                  <ButtonBase
                    key={language.id}
                    className={`${styles.tableRow} ${isSelected ? styles.selectedLanguage : ""}`}
                    onClick={() => deletion.handlers.handleToggleLanguage(language.id)}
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

      <LanguageCreateDialog form={form} create={create} />
    </Box>
  );
}
