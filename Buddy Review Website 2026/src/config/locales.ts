export const locales = ["th", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "th";

export const localeLabels: Record<Locale, string> = {
  th: "TH",
  en: "EN"
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
