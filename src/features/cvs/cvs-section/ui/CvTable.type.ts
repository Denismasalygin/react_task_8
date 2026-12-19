import type { MouseEvent } from "react";
import type { useCvsFilters } from "../model/useCvsFilters";
export interface CvTableProps {
  filters: ReturnType<typeof useCvsFilters>;
  isLoading: boolean;
  error: string | null;
  handleOpenCv: (id: string) => void;
  handleOpenMenu: (event: MouseEvent<HTMLElement>, id: string) => void;
}
