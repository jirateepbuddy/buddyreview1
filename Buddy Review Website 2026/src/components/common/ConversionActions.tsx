import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { conversionNavigation } from "@/config/navigation";
import type { Locale } from "@/config/locales";
import { cn } from "@/lib/utils";

type ConversionActionsProps = {
  locale: Locale;
  className?: string;
  align?: "left" | "center";
};

export function ConversionActions({
  locale,
  className,
  align = "left"
}: ConversionActionsProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row",
        align === "center" && "justify-center",
        className
      )}
    >
      <Button asChild size="lg">
        <Link href={`/${locale}${conversionNavigation.brand.href}`}>
          {conversionNavigation.brand.label[locale]}
          <ArrowRight data-icon="inline-end" />
        </Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href={`/${locale}${conversionNavigation.influencer.href}`}>
          {conversionNavigation.influencer.label[locale]}
        </Link>
      </Button>
    </div>
  );
}
