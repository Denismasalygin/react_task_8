import type { allowedCvSortFields } from "./cvs.service";
export type CvSortField = (typeof allowedCvSortFields)[number];
export type CvSortOrder = "asc" | "desc";
export interface GetCvsParams {
  search?: string;
  sortBy?: CvSortField;
  order?: CvSortOrder;
}

export interface UpdateCvData {
  name?: string;
  education?: string | null;
  description?: string | null;
}

export interface CreateCvData {
  name: string;
  education?: string;
  description?: string;
}
