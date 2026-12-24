import { useEffect, useState } from "react";
import { getSkillCatalog } from "../../skills/api/skills.api";

export function useProjectEnvironment() {
  const [options, setOptions] = useState<Awaited<ReturnType<typeof getSkillCatalog>>>();
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    getSkillCatalog()
      .then((items) => {
        if (active) setOptions(items);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, []);
  return { options: options ?? [], loading: !options && !error, error };
}
