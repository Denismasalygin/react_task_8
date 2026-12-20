import { useCallback, useEffect, useState } from "react";

import { getCvs } from "../api/cvs.api";
import type { Cv as BackendCv } from "../api/cvs.api.type";
import type { Cv } from "./cvs.type";

export function useCvsData(userId?: string) {
  const [cvs, setCvs] = useState<Cv[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const mapCv = useCallback(
    (cv: BackendCv): Cv => ({
      id: cv.id,
      name: cv.name,
      education: cv.education ?? "",
      description: cv.description ?? "",
      ownerId: cv.user_id,
      ownerName:
        [cv.user.profile?.first_name, cv.user.profile?.last_name].filter(Boolean).join(" ") ||
        cv.user.email,
    }),
    [],
  );

  useEffect(() => {
    let isCancelled = false;

    getCvs({ userId })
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
  }, [mapCv, userId]);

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
