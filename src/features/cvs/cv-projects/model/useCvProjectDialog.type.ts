import type { CvProjectFormValues } from "./cv-projects.type";
export interface UseCvProjectDialogProps {
  locale: string;
  initialValues: CvProjectFormValues;
  onSubmit: (values: CvProjectFormValues) => void | Promise<void>;
  onClose: () => void;
}
