import type { CvProjectDisplay } from "../model/cv-projects.type";
export interface CvProjectRowProps {
  item: CvProjectDisplay;
  handleOpenUpdate: (item: CvProjectDisplay) => void;
  handleOpenMenu: (event: React.MouseEvent<HTMLElement>, id: string) => void;
}
