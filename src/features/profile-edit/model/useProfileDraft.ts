import { useState } from "react";

export function useProfileDraft() {
  const [firstNameDraft, setFirstNameDraft] = useState<string | null>(null);
  const [lastNameDraft, setLastNameDraft] = useState<string | null>(null);
  const [departmentIdDraft, setDepartmentIdDraft] = useState<string | null>(null);
  const [positionIdDraft, setPositionIdDraft] = useState<string | null>(null);

  const resetDraft = () => {
    setFirstNameDraft(null);
    setLastNameDraft(null);
    setDepartmentIdDraft(null);
    setPositionIdDraft(null);
  };

  return {
    state: {
      firstNameDraft,
      lastNameDraft,
      departmentIdDraft,
      positionIdDraft,
    },
    handlers: {
      setFirstNameDraft,
      setLastNameDraft,
      setDepartmentIdDraft,
      setPositionIdDraft,
      resetDraft,
    },
  };
}
