import { Proficiency } from "./languages.types";
import type { ProfileLanguage } from "./languages.types";

export const LANGUAGE_CATALOG_MOCK = [
  "English",
  "German",
  "Russian",
  "Spanish",
  "French",
  "Italian",
  "Chinese",
  "Japanese",
];

export const INITIAL_LANGUAGES_MOCK: ProfileLanguage[] = [
  { id: "1", name: "Russian", proficiency: Proficiency.Native },
  { id: "2", name: "English", proficiency: Proficiency.B2 },
  { id: "3", name: "German", proficiency: Proficiency.A1 },
];
