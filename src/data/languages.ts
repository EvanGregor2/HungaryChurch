export type Language = "hu" | "en" | "pl" | "de" | "it" | "es" | "fr" | "sk";

export const VALID_LANGS: readonly Language[] = [
  "hu",
  "en",
  "pl",
  "de",
  "it",
  "es",
  "fr",
  "sk",
] as const;

export function isValidLang(value: string): value is Language {
  return (VALID_LANGS as readonly string[]).includes(value);
}

export const LANGUAGES: readonly {
  code: Language;
  nativeName: string;
  shortCode: string;
}[] = [
  { code: "hu", nativeName: "Magyar", shortCode: "HU" },
  { code: "en", nativeName: "English", shortCode: "EN" },
  { code: "pl", nativeName: "Polski", shortCode: "PL" },
  { code: "de", nativeName: "Deutsch", shortCode: "DE" },
  { code: "it", nativeName: "Italiano", shortCode: "IT" },
  { code: "es", nativeName: "Español", shortCode: "ES" },
  { code: "fr", nativeName: "Français", shortCode: "FR" },
  { code: "sk", nativeName: "Slovenčina", shortCode: "SK" },
] as const;
