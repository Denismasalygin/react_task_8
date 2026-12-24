import type { Cv as BackendCv } from "../../cvs-section/api/cvs.api.type";
import type { CvDetailsValues } from "./cvsDetails.type";
export interface UseCvDetailsSaveOptions {
  cvId: string;
  cv: BackendCv | null;
  values: CvDetailsValues;
  onSuccess: (updatedCv: BackendCv) => void;
}
