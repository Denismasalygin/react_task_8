export interface CvsDetailsProps {
  cvId: string;
}

export interface CvDetailsValues {
  name: string;
  education: string;
  description: string;
}

export type CvTab = "details" | "skills" | "projects" | "preview";
