export interface Cv {
  id: string;
  name: string;
  education: string;
  description: string;
  ownerId: string;
  ownerName: string;
}

export interface CvFormValues {
  name: string;
  education: string;
  description: string;
}

export type CvSortField = "name" | "education" | "ownerName";

export type SortDirection = "asc" | "desc";

export interface CvCreateDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: CvFormValues) => Promise<boolean>;
}

export interface CvMenu {
  anchor: HTMLElement;
  cvId: string;
}
