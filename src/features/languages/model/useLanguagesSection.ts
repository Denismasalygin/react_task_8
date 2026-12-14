import { useCallback, useEffect, useMemo, useState } from "react";

import { apiFetch } from "@/shared/lib/api";
import { getUserById } from "@/features/employees/api/getUserById";
import { getLanguageCatalog } from "../api/languages.api";

import type { ModalMode, ProfileLanguage, Proficiency } from "./languages.types";

export function useLanguagesSection(userId: string, isEditable: boolean) {
  const [languages, setLanguages] = useState<ProfileLanguage[]>([]);
  const [languageCatalog, setLanguageCatalog] = useState<string[]>([]);

  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [languageName, setLanguageName] = useState("");
  const [selectedProficiency, setSelectedProficiency] = useState<Proficiency | "">("");
  const [editingLanguageId, setEditingLanguageId] = useState<string | null>(null);

  const [isRemoving, setIsRemoving] = useState(false);
  const [selectedForRemoval, setSelectedForRemoval] = useState<string[]>([]);

  const loadLanguages = useCallback(async () => {
    const [employee, catalog] = await Promise.all([getUserById(userId), getLanguageCatalog()]);

    const employeeLanguages: ProfileLanguage[] = (employee.profile?.languages ?? []).map(
      (language) => ({
        id: language.id,
        name: language.name,
        proficiency: language.proficiency as Proficiency,
      }),
    );

    setLanguages(employeeLanguages);
    setLanguageCatalog(catalog.map((language) => language.name));
  }, [userId]);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        await loadLanguages();
      } catch (error) {
        if (isMounted) {
          console.error("Failed to load employee languages:", error);
        }
      }
    };

    void load();

    return () => {
      isMounted = false;
    };
  }, [loadLanguages]);

  const availableLanguages = useMemo(
    () => languageCatalog.filter((name) => !languages.some((language) => language.name === name)),
    [languageCatalog, languages],
  );

  const editingLanguage = languages.find((language) => language.id === editingLanguageId);

  const handleAdd = () => {
    if (!isEditable) return;

    setLanguageName("");
    setSelectedProficiency("");
    setEditingLanguageId(null);
    setModalMode("add");
  };

  const handleEdit = (language: ProfileLanguage) => {
    if (!isEditable || isRemoving) return;

    setEditingLanguageId(language.id);
    setLanguageName(language.name);
    setSelectedProficiency(language.proficiency);
    setModalMode("update");
  };

  const handleClose = () => {
    setModalMode(null);
    setEditingLanguageId(null);
  };

  const handleConfirm = async () => {
    if (!isEditable || !selectedProficiency) return;

    try {
      if (modalMode === "add") {
        if (!languageName || !availableLanguages.includes(languageName)) return;

        const response = await apiFetch("/profile/languages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: languageName,
            proficiency: selectedProficiency,
            userId,
          }),
        });

        if (!response.ok) {
          const result = await response.json();
          throw new Error(result.message || "Failed to add language");
        }
      }

      if (modalMode === "update" && editingLanguageId) {
        const response = await apiFetch(`/profile/languages/${editingLanguageId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            proficiency: selectedProficiency,
            userId,
          }),
        });

        if (!response.ok) {
          const result = await response.json();
          throw new Error(result.message || "Failed to update language");
        }
      }

      await loadLanguages();
      handleClose();
    } catch (error) {
      console.error("Failed to save language:", error);
    }
  };

  const handleStartRemoving = () => {
    if (!isEditable) return;

    setIsRemoving(true);
    setSelectedForRemoval([]);
  };

  const handleCancelRemoving = () => {
    setIsRemoving(false);
    setSelectedForRemoval([]);
  };

  const handleToggleRemoval = (languageId: string) => {
    if (!isRemoving) return;

    setSelectedForRemoval((previous) =>
      previous.includes(languageId)
        ? previous.filter((id) => id !== languageId)
        : [...previous, languageId],
    );
  };

  const handleDelete = async () => {
    if (!isEditable || selectedForRemoval.length === 0) return;

    try {
      await Promise.all(
        selectedForRemoval.map(async (languageId) => {
          const response = await apiFetch(
            `/profile/languages/${languageId}?userId=${encodeURIComponent(userId)}`,
            { method: "DELETE" },
          );

          if (!response.ok) {
            const result = await response.json();
            throw new Error(result.message || "Failed to delete language");
          }
        }),
      );

      await loadLanguages();
      setSelectedForRemoval([]);
      setIsRemoving(false);
    } catch (error) {
      console.error("Failed to delete languages:", error);
    }
  };

  const isUpdateChanged =
    modalMode === "update" &&
    editingLanguage !== undefined &&
    selectedProficiency !== editingLanguage.proficiency;

  const canConfirm =
    modalMode === "add"
      ? Boolean(languageName && selectedProficiency && availableLanguages.includes(languageName))
      : Boolean(isUpdateChanged);

  return {
    languages,
    modalMode,
    languageName,
    selectedProficiency,
    editingLanguage,
    availableLanguages,
    isRemoving,
    selectedForRemoval,
    canConfirm,
    handleAdd,
    handleEdit,
    handleClose,
    handleConfirm,
    handleStartRemoving,
    handleCancelRemoving,
    handleToggleRemoval,
    handleDelete,
    setLanguageName,
    setSelectedProficiency,
  };
}
