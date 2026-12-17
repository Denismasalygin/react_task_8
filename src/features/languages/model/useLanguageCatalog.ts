import { useCallback, useEffect, useState } from "react";

import { createLanguage, deleteLanguage, getLanguageCatalog } from "../api/languages.api";

import type { CreateLanguageData, LanguageCatalogItem } from "../api/languages.api";

export function useLanguageCatalog() {
  const [languages, setLanguages] = useState<LanguageCatalogItem[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const [languageName, setLanguageName] = useState("");
  const [nativeName, setNativeName] = useState("");
  const [iso2, setIso2] = useState("");

  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);

  const loadLanguages = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await getLanguageCatalog();
      setLanguages(result);
    } catch (error) {
      console.error("Failed to load language catalog:", error);
      setError("loadError");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    getLanguageCatalog()
      .then((result) => {
        if (isMounted) {
          setLanguages(result);
        }
      })
      .catch((error) => {
        console.error("Failed to load language catalog:", error);

        if (isMounted) {
          setError("loadError");
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleOpenAddDialog = () => {
    setLanguageName("");
    setNativeName("");
    setIso2("");
    setError(null);
    setIsAddDialogOpen(true);
  };

  const handleCloseAddDialog = () => {
    if (isSaving) return;

    setIsAddDialogOpen(false);
    setLanguageName("");
    setNativeName("");
    setIso2("");
  };

  const handleAddLanguage = async () => {
    if (!canAdd) return;

    const data: CreateLanguageData = {
      name: languageName.trim(),
      native_name: nativeName.trim(),
      iso2: iso2.trim().toLowerCase(),
    };

    setIsSaving(true);
    setError(null);

    try {
      const language = await createLanguage(data);

      setLanguages((previous) =>
        [...previous, language].sort((a, b) => a.name.localeCompare(b.name)),
      );

      setIsAddDialogOpen(false);
      setLanguageName("");
      setNativeName("");
      setIso2("");
    } catch (error) {
      console.error("Failed to create language:", error);
      setError("saveError");
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleLanguage = (languageId: string) => {
    setSelectedLanguages((previous) =>
      previous.includes(languageId)
        ? previous.filter((id) => id !== languageId)
        : [...previous, languageId],
    );
  };

  const handleDeleteSelected = async () => {
    if (selectedLanguages.length === 0 || isDeleting) return;

    setIsDeleting(true);
    setError(null);

    try {
      await Promise.all(selectedLanguages.map((languageId) => deleteLanguage(languageId)));

      setLanguages((previous) =>
        previous.filter((language) => !selectedLanguages.includes(language.id)),
      );

      setSelectedLanguages([]);
    } catch (error) {
      console.error("Failed to delete selected languages:", error);
      setError("deleteError");

      await loadLanguages();
    } finally {
      setIsDeleting(false);
    }
  };

  const canAdd = Boolean(
    languageName.trim() && nativeName.trim() && /^[a-z]{2}$/i.test(iso2.trim()),
  );

  const hasSelectedLanguages = selectedLanguages.length > 0;

  return {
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

    loadLanguages,
  };
}
