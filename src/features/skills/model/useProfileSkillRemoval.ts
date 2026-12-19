import { useState } from "react";
import { deleteProfileSkill } from "../api/skills.api";
export function useProfileSkillRemoval(
  userId: string,
  enabled: boolean,
  execute: (save: () => Promise<void>) => Promise<boolean>,
) {
  const [isRemoving, setRemoving] = useState(false);
  const [selectedForRemoval, setSelected] = useState<string[]>([]);
  function handleStartRemoving() {
    if (enabled) setRemoving(true);
  }
  function handleCancelRemoving() {
    setRemoving(false);
    setSelected([]);
  }
  function handleToggleRemoval(id: string) {
    if (!isRemoving || !enabled) return;
    setSelected((ids) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]));
  }
  async function handleDelete() {
    if (!enabled || !selectedForRemoval.length) return;
    const saved = await execute(async () => {
      for (const id of selectedForRemoval) {
        await deleteProfileSkill(userId, id);
        setSelected((ids) => ids.filter((item) => item !== id));
      }
    });
    if (saved) handleCancelRemoving();
  }
  return {
    isRemoving,
    selectedForRemoval,
    handleStartRemoving,
    handleCancelRemoving,
    handleToggleRemoval,
    handleDelete,
  };
}
