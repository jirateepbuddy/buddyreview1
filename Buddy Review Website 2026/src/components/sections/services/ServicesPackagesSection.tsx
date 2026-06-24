import Link from "next/link";
import { CheckCircle2, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SectionShell } from "@/components/common/SectionShell";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/config/locales";
import type { ServicesPageContent } from "@/types/content";

type ServicesPackagesSectionProps = {
  locale: Locale;
  packages: ServicesPageContent["packages"];
};

export function ServicesPackagesSection({
  locale,
  packages
}: ServicesPackagesSectionProps) {
  return (
    <SectionShell className="py-16 md:py-24">
      <MotionFadeUp>
        <SectionHeading
          align="center"
          description={packages.description[locale]}
          title={packages.title[locale]}
        />
      </MotionFadeUp>

      <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-4">
        {packages.items.map((item, index) => (
          <MotionFadeUp
            className="h-full"
            key={item.name.en}
            transition={{ delay: index * 0.06 }}
          >
            <article
              className={`blur-gradient-surface relative flex h-full min-h-[34rem] flex-col overflow-hidden rounded-[1.25rem] p-6 ${
                item.highlighted ? "border-primary/70 shadow-glow" : ""
              }`}
            >
              {item.highlighted ? (
                <div className="from-brand-pink via-primary to-brand-purple absolute top-0 right-0 left-0 h-1 bg-gradient-to-r" />
              ) : null}
              <div className="mb-8 flex items-center justify-between gap-4">
                <span className="text-primary rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                  {item.tier[locale]}
                </span>
                {item.highlighted ? (
                  <Sparkles className="text-brand-pink size-5" />
                ) : null}
              </div>

              <div className="min-h-[10.75rem]">
                <h3 className="text-3xl leading-none font-semibold">
                  {item.name[locale]}
                </h3>
                <p className="font-display mt-4 text-4xl font-semibold text-white">
                  {item.price[locale]}
                </p>
                <p className="text-muted-foreground mt-4 text-sm leading-6">
                  {item.description[locale]}
                </p>
              </div>

              <ul className="mt-2 flex flex-1 flex-col gap-3">
                {item.features.map((feature) => (
                  <li
                    className="text-muted-foreground flex min-h-6 gap-3 text-sm leading-6"
                    key={feature.en}
                  >
                    <CheckCircle2 className="text-primary mt-1 size-4 shrink-0" />
                    <span>{feature[locale]}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className="mt-8 w-full"
                variant={item.highlighted ? "default" : "outline"}
              >
                <Link href={`/${locale}${item.cta.href}`}>
                  {item.cta.label[locale]}
                </Link>
              </Button>
            </article>
          </MotionFadeUp>
        ))}
      </div>
    </SectionShell>
  );
}
