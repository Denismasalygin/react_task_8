import type { CvDetailsValues } from "./cvsDetails.type";

export interface UseCvDetailsDataOptions {
  cvId: string;
  onLoaded: (values: CvDetailsValues) => void;
}
