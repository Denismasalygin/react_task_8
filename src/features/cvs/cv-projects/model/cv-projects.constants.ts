import type { CvProjectFormValues } from "./cv-projects.types";

export const INITIAL_CV_PROJECT_FORM: CvProjectFormValues = {
  projectId: "",
  startDate: "",
  endDate: "",
  responsibilities: "",
};

export const DATE_INPUT_LENGTH = 10;
export const DATE_DIGITS_LENGTH = 8;
