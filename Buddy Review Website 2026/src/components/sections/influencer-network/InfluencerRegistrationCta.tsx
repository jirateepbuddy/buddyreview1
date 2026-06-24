import Link from "next/link";
import { SectionShell } from "@/components/common/SectionShell";
import { Button } from "@/components/ui/button";
import { InfluencerRegistrationForm } from "@/components/sections/influencer-network/InfluencerRegistrationForm";
import type { Locale } from "@/config/locales";
import type { InfluencerNetworkPageContent } from "@/types/content";

export function InfluencerRegistrationCta({
  cta,
  locale
}: {
  cta: InfluencerNetworkPageContent["registrationCta"];
  locale: Locale;
}) {
  return (
    <SectionShell className="pt-10 pb-24 md:pb-32" id="creator-registration">
      <div className="blur-gradient-surface relative overflow-hidden rounded-[1.5rem] p-6 md:p-10">
        <div className="relative grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <p className="text-primary mb-3 text-sm font-semibold">
              {locale === "th"
                ? "Creator registration"
                : "Creator registration"}
            </p>
            <h2 className="mb-5 text-3xl leading-tight font-semibold md:text-5xl">
              {cta.title[locale]}
            </h2>
            <p className="text-muted-foreground text-base leading-7">
              {cta.description[locale]}
            </p>
            <Button asChild className="mt-7" variant="outline">
              <Link href={`/${locale}/faqs?audience=influencer`}>
                {locale === "th"
                  ? "อ่านคำถามที่พบบ่อยสำหรับครีเอเตอร์"
                  : "Read creator FAQs"}
              </Link>
            </Button>
          </div>
          <InfluencerRegistrationForm locale={locale} />
        </div>
      </div>
    </SectionShell>
  );
}
