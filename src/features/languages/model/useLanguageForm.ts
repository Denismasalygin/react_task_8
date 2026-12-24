import type { UseLanguageFormOptions } from "./useLanguageForm.type";
import { useCallback, useState } from "react";

export function useLanguageForm({ setError }: UseLanguageFormOptions) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [languageName, setLanguageName] = useState("");
  const [nativeName, setNativeName] = useState("");
  const [iso2, setIso2] = useState("");

  const handleOpenAddDialog = useCallback(() => {
    setLanguageName("");
    setNativeName("");
    setIso2("");
    setError(null);
    setIsAddDialogOpen(true);
  }, [setError]);

  const handleCloseAddDialog = useCallback(() => {
    setIsAddDialogOpen(false);
    setLanguageName("");
    setNativeName("");
    setIso2("");
  }, []);

  const canAdd = Boolean(
    languageName.trim() && nativeName.trim() && /^[a-z]{2}$/i.test(iso2.trim()),
  );

  return {
    state: { isAddDialogOpen, languageName, nativeName, iso2 },
    validation: { canAdd },
    handlers: {
      setLanguageName,
      setNativeName,
      setIso2,
      handleOpenAddDialog,
      handleCloseAddDialog,
    },
  };
}
