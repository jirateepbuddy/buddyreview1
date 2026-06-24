import { notFound } from "next/navigation";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { AppProviders } from "@/components/layout/AppProviders";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { DynamicGradientBackground } from "@/components/interactive/DynamicGradientBackground";
import { GlobalInteractionLayer } from "@/components/interactive/GlobalInteractionLayer";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { RouteTransition } from "@/components/layout/RouteTransition";
import { SkipLink } from "@/components/layout/SkipLink";
import { defaultLocale, isLocale, type Locale } from "@/config/locales";
import {
  localBusinessSchema,
  organizationSchema,
  websiteSchema
} from "@/lib/seo/schema";
import { TrackingPixels } from "@/lib/tracking/pixels";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return [{ locale: "th" }, { locale: "en" }];
}

export default async function LocaleLayout({
  children,
  params
}: LocaleLayoutProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale: Locale = localeParam || defaultLocale;

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <AppProviders>
          <PageWrapper>
            <SkipLink />
            <DynamicGradientBackground />
            <GlobalInteractionLayer />
            <SiteHeader locale={locale} />
            <main className="relative" id="main-content">
              <RouteTransition>{children}</RouteTransition>
            </main>
            <SiteFooter locale={locale} />
          </PageWrapper>
          <Script id="organization-schema" type="application/ld+json">
            {JSON.stringify(organizationSchema())}
          </Script>
          <Script id="website-schema" type="application/ld+json">
            {JSON.stringify(websiteSchema(locale))}
          </Script>
          <Script id="local-business-schema" type="application/ld+json">
            {JSON.stringify(localBusinessSchema(locale))}
          </Script>
          <TrackingPixels />
          <Analytics />
        </AppProviders>
      </body>
    </html>
  );
}
