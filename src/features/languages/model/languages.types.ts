export type Proficiency = "A1" | "A2" | "B1" | "B2" | "C1" | "C2" | "Native";

export interface ProfileLanguage {
  id: string;
  name: string;
  proficiency: Proficiency;
}

export interface LanguagesSectionProps {
  isEditable: boolean;
}
