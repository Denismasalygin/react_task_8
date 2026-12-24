import { LANGUAGE_TRANSLATION_KEYS } from "./languages.constants";

export type LanguageTranslationKey =
  (typeof LANGUAGE_TRANSLATION_KEYS)[keyof typeof LANGUAGE_TRANSLATION_KEYS];
