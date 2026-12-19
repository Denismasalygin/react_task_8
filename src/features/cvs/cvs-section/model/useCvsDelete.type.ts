import type { Cv } from "./cvs.type";
export interface UseCvsDeleteOptions {
  setCvs: React.Dispatch<React.SetStateAction<Cv[]>>;
  setError: (error: string | null) => void;
}
