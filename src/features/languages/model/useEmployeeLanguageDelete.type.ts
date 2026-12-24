export interface UseEmployeeLanguageDeleteOptions {
  userId: string;
  isEditable: boolean;
  selectedForRemoval: string[];
  loadLanguages: () => Promise<void>;
  onSuccess: () => void;
}
