import { useState } from "react";

export function useProfileDraft() {
  const [emailDraft, setEmailDraft] = useState<string | null>(null);
  const [firstNameDraft, setFirstNameDraft] = useState<string | null>(null);
  const [lastNameDraft, setLastNameDraft] = useState<string | null>(null);
  const [departmentIdDraft, setDepartmentIdDraft] = useState<string | null>(null);
  const [positionIdDraft, setPositionIdDraft] = useState<string | null>(null);

  const resetDraft = () => {
    setEmailDraft(null);
    setFirstNameDraft(null);
    setLastNameDraft(null);
    setDepartmentIdDraft(null);
    setPositionIdDraft(null);
  };

  return {
    state: {
      emailDraft,
      firstNameDraft,
      lastNameDraft,
      departmentIdDraft,
      positionIdDraft,
    },
    handlers: {
      setEmailDraft,
      setFirstNameDraft,
      setLastNameDraft,
      setDepartmentIdDraft,
      setPositionIdDraft,
      resetDraft,
    },
  };
}
