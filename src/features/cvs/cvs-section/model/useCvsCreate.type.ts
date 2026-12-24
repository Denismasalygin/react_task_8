import type { Cv as BackendCv } from "../api/cvs.api.type";
import type { Cv } from "./cvs.type";
export interface UseCvsCreateOptions {
  mapCv: (cv: BackendCv) => Cv;
  setCvs: React.Dispatch<React.SetStateAction<Cv[]>>;
  setError: (error: string | null) => void;
}
