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
  { id: "1", name: "Russian", proficiency: "Native" },
  { id: "2", name: "English", proficiency: "B2" },
  { id: "3", name: "German", proficiency: "A1" },
];
