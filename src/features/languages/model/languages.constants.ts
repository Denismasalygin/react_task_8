import { Proficiency } from "./languages.types";

export const PROFICIENCY_OPTIONS: Proficiency[] = [
  Proficiency.A1,
  Proficiency.A2,
  Proficiency.B1,
  Proficiency.B2,
  Proficiency.C1,
  Proficiency.C2,
  Proficiency.Native,
];

export const LANGUAGE_TRANSLATION_KEYS = {
  English: "languages.English",
  German: "languages.German",
  Russian: "languages.Russian",
  Spanish: "languages.Spanish",
  French: "languages.French",
  Italian: "languages.Italian",
  Chinese: "languages.Chinese",
  Japanese: "languages.Japanese",
} as const;
