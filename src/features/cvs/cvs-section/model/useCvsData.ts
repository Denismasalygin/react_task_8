import { useCallback, useEffect, useState } from "react";

import { getCvs } from "../api/cvs.api";
import type { Cv as BackendCv } from "../api/cvs.api.type";
import type { Cv } from "./cvs.type";

export function useCvsData(employeeEmail: string) {
  const [cvs, setCvs] = useState<Cv[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const mapCv = useCallback(
    (cv: BackendCv): Cv => ({
      id: cv.id,
      name: cv.name,
      education: cv.education ?? "",
      description: cv.description ?? "",
      employeeEmail,
    }),
    [employeeEmail],
  );

  useEffect(() => {
    let isCancelled = false;

    getCvs()
      .then((result) => {
        if (isCancelled) return;

        setCvs(result.map(mapCv));
        setError(null);
      })
      .catch((requestError) => {
        if (isCancelled) return;

        setError(requestError instanceof Error ? requestError.message : "Failed to load CVs");
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [mapCv]);

  return {
    data: {
      cvs,
      isLoading,
      error,
    },
    handlers: {
      setCvs,
      setError,
      mapCv,
    },
  };
}
