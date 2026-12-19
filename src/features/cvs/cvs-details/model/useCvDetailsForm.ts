import { useCallback, useMemo, useState } from "react";

import type { CvDetailsValues } from "./cvsDetails.type";

const EMPTY_VALUES: CvDetailsValues = {
  name: "",
  education: "",
  description: "",
};

export function useCvDetailsForm() {
  const [values, setValues] = useState<CvDetailsValues>(EMPTY_VALUES);
  const [savedValues, setSavedValues] = useState<CvDetailsValues>(EMPTY_VALUES);

  const initialize = useCallback((nextValues: CvDetailsValues) => {
    setValues(nextValues);
    setSavedValues(nextValues);
  }, []);

  const setName = useCallback((name: string) => {
    setValues((previous) => ({ ...previous, name }));
  }, []);

  const setEducation = useCallback((education: string) => {
    setValues((previous) => ({ ...previous, education }));
  }, []);

  const setDescription = useCallback((description: string) => {
    setValues((previous) => ({ ...previous, description }));
  }, []);

  const isDirty = useMemo(
    () =>
      values.name !== savedValues.name ||
      values.education !== savedValues.education ||
      values.description !== savedValues.description,
    [values, savedValues],
  );

  return {
    values,
    isDirty,
    initialize,
    setName,
    setEducation,
    setDescription,
  };
}
