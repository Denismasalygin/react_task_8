"use client";
import { LanguageDialog } from "./LanguageDialog";

import { Box, Button, Typography } from "@mui/material";
import { useTranslations } from "next-intl";

import { getLanguageTranslationKey, getProficiencyClass } from "../model/languages.utils";
import { useEmployeeLanguagesData } from "../model/useEmployeeLanguagesData";
import { useEmployeeLanguageForm } from "../model/useEmployeeLanguageForm";
import { useEmployeeLanguageRemoval } from "../model/useEmployeeLanguageRemoval";
import { useEmployeeLanguageSave } from "../model/useEmployeeLanguageSave";
import { useEmployeeLanguageDelete } from "../model/useEmployeeLanguageDelete";
import type { LanguagesSectionProps, ProfileLanguage } from "../model/languages.type";

import styles from "./languagesSection.module.css";

export function LanguagesSection({ userId, isEditable }: LanguagesSectionProps) {
  const t = useTranslations("Languages");

  const data = useEmployeeLanguagesData(userId);

  const form = useEmployeeLanguageForm(data.data.languages, data.data.languageCatalog);

  const removal = useEmployeeLanguageRemoval(isEditable);

  const save = useEmployeeLanguageSave({
    userId,
    isEditable,
    form: {
      modalMode: form.state.modalMode,
      languageName: form.state.languageName,
      selectedProficiency: form.state.selectedProficiency,
      availableLanguages: form.data.availableLanguages,
      editingLanguageId: form.state.editingLanguageId,
    },
    loadLanguages: data.handlers.loadLanguages,
    onSuccess: form.handlers.handleClose,
  });

  const deletion = useEmployeeLanguageDelete({
    userId,
    isEditable,
    selectedForRemoval: removal.state.selectedForRemoval,
    loadLanguages: data.handlers.loadLanguages,
    onSuccess: () => {
      removal.handlers.setSelectedForRemoval([]);
      removal.handlers.setIsRemoving(false);
    },
  });

  const languages = data.data.languages;
  const { isRemoving, selectedForRemoval } = removal.state;

  const allAssigned =
    data.data.languageCatalog.length > 0 && form.data.availableLanguages.length === 0;

  const handleAdd = () => {
    if (!isEditable || allAssigned) return;

    form.handlers.handleOpenAdd();
  };

  const handleEdit = (language: ProfileLanguage) => {
    if (!isEditable || isRemoving) return;

    form.handlers.handleOpenEdit(language);
  };

  return (
    <Box className={styles.languagesPage}>
      <Box className={styles.content}>
        <Typography component="h1" className="pageTitle">
          {t("title")}
        </Typography>

        <Box className={styles.languageContent}>
          <Box className={styles.languageList}>
            {languages.map((language) => {
              const isSelected = selectedForRemoval.includes(language.id);
              const translationKey = getLanguageTranslationKey(language.name);

              return (
                <Box
                  key={language.id}
                  className={`${styles.language} ${isSelected ? styles.selectedLanguage : ""}`}
                  onClick={() =>
                    isRemoving
                      ? removal.handlers.handleToggleRemoval(language.id)
                      : handleEdit(language)
                  }
                >
                  <Typography
                    className={`${styles.proficiency} ${
                      styles[getProficiencyClass(language.proficiency)]
                    }`}
                  >
                    {language.proficiency}
                  </Typography>

                  <Typography className={styles.languageName}>
                    {translationKey ? t(translationKey) : language.name}
                  </Typography>
                </Box>
              );
            })}
          </Box>

          {isEditable && (
            <Box className={styles.actions}>
              {allAssigned && !isRemoving && (
                <Typography role="status" className={styles.allAssigned}>
                  {t("allAssigned")}
                </Typography>
              )}
              <Button
                variant="outlined"
                disabled={allAssigned && !isRemoving}
                onClick={isRemoving ? removal.handlers.handleCancelRemoving : handleAdd}
                className={styles.actionButton}
              >
                {isRemoving ? t("cancel") : t("add")}
              </Button>

              <Button
                variant="contained"
                onClick={isRemoving ? deletion.handleDelete : removal.handlers.handleStartRemoving}
                disabled={isRemoving && selectedForRemoval.length === 0}
                className={styles.deleteButton}
              >
                {isRemoving ? (
                  <>
                    {t("removeSelected")}
                    <span className={styles.deleteCount}>{selectedForRemoval.length}</span>
                  </>
                ) : (
                  t("remove")
                )}
              </Button>
            </Box>
          )}
        </Box>
      </Box>

      <LanguageDialog form={form} save={save} />
    </Box>
  );
}
