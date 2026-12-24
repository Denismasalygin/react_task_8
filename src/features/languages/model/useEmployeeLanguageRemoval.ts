import { useState } from "react";

export function useEmployeeLanguageRemoval(isEditable: boolean) {
  const [isRemoving, setIsRemoving] = useState(false);
  const [selectedForRemoval, setSelectedForRemoval] = useState<string[]>([]);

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

  return {
    state: { isRemoving, selectedForRemoval },
    data: { hasSelectedForRemoval: selectedForRemoval.length > 0 },
    handlers: {
      handleStartRemoving,
      handleCancelRemoving,
      handleToggleRemoval,
      setSelectedForRemoval,
      setIsRemoving,
    },
  };
}
