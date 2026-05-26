import type { Locale } from "@/config/locales";

export type LocalizedString = Record<Locale, string>;

export type LocalizedContent<T> = Record<Locale, T>;
