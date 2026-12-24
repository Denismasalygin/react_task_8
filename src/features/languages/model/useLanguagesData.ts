import { useCallback, useEffect, useState } from "react";

import { getLanguageCatalog } from "../api/languages.api";
import type { LanguageCatalogItem } from "../api/languages.api.type";

export function useLanguagesData() {
  const [languages, setLanguages] = useState<LanguageCatalogItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  return {
    data: { languages, isLoading, error },
    handlers: { setLanguages, setError, loadLanguages },
  };
}
