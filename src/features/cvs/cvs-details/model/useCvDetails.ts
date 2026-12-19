import { useCallback } from "react";
import type { Cv as BackendCv } from "../../cvs-section/api/cvs.api.type";
import { useCvDetailsForm } from "./useCvDetailsForm";
import { useCvDetailsSave } from "./useCvDetailsSave";
import { useCvDetailsData } from "./useCvDetailsData";
export function useCvDetails(cvId: string) {
  const form = useCvDetailsForm();
  const initializeForm = form.initialize;

  const data = useCvDetailsData({
    cvId,
    onLoaded: initializeForm,
  });

  const setCv = data.handlers.setCv;

  const handleSaveSuccess = useCallback(
    (updatedCv: BackendCv) => {
      setCv(updatedCv);

      initializeForm({
        name: updatedCv.name,
        education: updatedCv.education ?? "",
        description: updatedCv.description ?? "",
      });
    },
    [setCv, initializeForm],
  );

  const save = useCvDetailsSave({
    cvId,
    cv: data.data.cv,
    values: form.values,
    onSuccess: handleSaveSuccess,
  });

  return { data, form, save };
}
