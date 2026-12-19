export interface UseProjectDeleteOptions {
  selectedProjectIds: string[];
  clearSelection: () => void;
  closeAfterDelete: () => void;
  loadProjects: () => Promise<void>;
  setError: (value: string) => void;
}
