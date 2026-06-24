import type { LocalizedString } from "@/types/localized";

export type SeoFields = {
  title: LocalizedString;
  description: LocalizedString;
  canonicalPath: string;
  ogImage?: string;
  keywords?: string[];
};
