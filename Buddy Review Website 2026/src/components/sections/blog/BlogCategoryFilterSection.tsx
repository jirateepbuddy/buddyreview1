import { SectionShell } from "@/components/common/SectionShell";
import type { Locale } from "@/config/locales";
import type { BlogCategory } from "@/types/content";

type BlogCategoryFilterSectionProps = {
  categories: BlogCategory[];
  locale: Locale;
};

export function BlogCategoryFilterSection({ categories, locale }: BlogCategoryFilterSectionProps) {
  if (!categories.length) {
    return null;
  }

  return (
    <SectionShell className="py-8 md:py-10">
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <a
            className="rounded-md border border-border bg-white/6 px-3 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
            href={`?category=${category.slug}`}
            key={category.slug}
          >
            {category.label[locale]}
          </a>
        ))}
      </div>
    </SectionShell>
  );
}
