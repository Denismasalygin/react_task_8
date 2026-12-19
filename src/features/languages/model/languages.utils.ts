import type { LanguageTranslationKey } from "./languages.utils.type";
import { LANGUAGE_TRANSLATION_KEYS } from "./languages.constants";
import { Proficiency, type LanguageProficiencyClass } from "./languages.type";

export function getLanguageTranslationKey(name: string): LanguageTranslationKey | null {
  return LANGUAGE_TRANSLATION_KEYS[name as keyof typeof LANGUAGE_TRANSLATION_KEYS] ?? null;
}

export function getProficiencyClass(level: Proficiency): LanguageProficiencyClass {
  switch (level) {
    case Proficiency.A1:
    case Proficiency.A2:
      return "levelBeginner";

    case Proficiency.B1:
    case Proficiency.B2:
      return "levelIntermediate";

    case Proficiency.C1:
      return "levelAdvanced";

    case Proficiency.C2:
    case Proficiency.Native:
      return "levelNative";
  }
}
