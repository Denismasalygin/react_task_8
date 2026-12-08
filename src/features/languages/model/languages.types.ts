export enum Proficiency {
  A1 = "A1",
  A2 = "A2",
  B1 = "B1",
  B2 = "B2",
  C1 = "C1",
  C2 = "C2",
  Native = "Native",
}

export interface ProfileLanguage {
  id: string;
  name: string;
  proficiency: Proficiency;
}

export interface LanguagesSectionProps {
  isEditable: boolean;
}
