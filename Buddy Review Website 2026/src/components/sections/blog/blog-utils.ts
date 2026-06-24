import type { Locale } from "@/config/locales";
import type { BlogPost } from "@/types/content";

export function formatPostDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "th" ? "th-TH" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(date));
}

export function getFeaturedPost(posts: BlogPost[]) {
  return posts.find((post) => post.featured) ?? posts[0] ?? null;
}
