import Image from "next/image";
import Link from "next/link";
import { conversionNavigation, mainNavigation } from "@/config/navigation";
import type { Locale } from "@/config/locales";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-white/10 bg-black py-14 backdrop-blur-xl">
      <div className="section-shell flex flex-col gap-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.7fr_0.7fr]">
          <div className="flex flex-col gap-5">
            <Image
              alt="Buddy Review"
              className="h-9 w-fit"
              height={48}
              src="/logos/buddy-review-primary-white.png"
              width={164}
            />
            <p className="text-muted-foreground max-w-xl text-sm leading-6">
              {siteConfig.description}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="sm">
                <Link href={`/${locale}${conversionNavigation.brand.href}`}>
                  {conversionNavigation.brand.label[locale]}
                </Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link
                  href={`/${locale}${conversionNavigation.influencer.href}`}
                >
                  {conversionNavigation.influencer.label[locale]}
                </Link>
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-foreground text-sm font-semibold">
              {locale === "th" ? "เว็บไซต์" : "Website"}
            </p>
            <nav className="text-muted-foreground grid gap-2 text-sm">
              {mainNavigation.map((item) => (
                <Link
                  className="hover:text-foreground transition-colors"
                  href={`/${locale}${item.href}`}
                  key={item.href}
                >
                  {item.label[locale]}
                </Link>
              ))}
            </nav>
          </div>

          <div className="text-muted-foreground flex flex-col gap-3 text-sm">
            <p className="text-foreground font-semibold">
              {locale === "th" ? "ติดต่อ" : "Contact"}
            </p>
            <p className="leading-6">{siteConfig.contact.company}</p>
            <p className="leading-6">{siteConfig.contact.phone}</p>
            <Link
              className="hover:text-foreground"
              href={`mailto:${siteConfig.contact.emails[0]}`}
            >
              {siteConfig.contact.emails[0]}
            </Link>
            <p className="text-muted-foreground pt-2 text-xs leading-5">
              {siteConfig.contact.registration}
            </p>
            <p className="text-foreground pt-2 text-xs font-semibold tracking-normal uppercase">
              {locale === "th" ? "Social Media" : "Social Media"}
            </p>
            <div className="flex flex-wrap gap-2">
              {siteConfig.contact.socialMedia.map((social) => (
                <Link
                  aria-label={social.label}
                  className="grid size-9 place-items-center rounded-full transition-transform hover:scale-110"
                  href={social.href}
                  key={social.label}
                  rel="noreferrer"
                  target="_blank"
                >
                  <Image
                    alt=""
                    className="size-9 rounded-full object-cover"
                    height={36}
                    src={social.icon}
                    width={36}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="text-muted-foreground flex flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Buddy Review. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link
              className="hover:text-foreground"
              href="https://business.buddyreview.co/document/privacy_policy.pdf"
              rel="noreferrer"
              target="_blank"
            >
              {locale === "th" ? "นโยบายความเป็นส่วนตัว" : "Privacy Policy"}
            </Link>
            <Link
              className="hover:text-foreground"
              href="https://business.buddyreview.co/document/terms_and_conditions.pdf"
              rel="noreferrer"
              target="_blank"
            >
              {locale === "th" ? "ข้อกำหนดการใช้งาน" : "Terms of Service"}
            </Link>
            <Link
              className="hover:text-foreground"
              href={`/${locale}/faqs?audience=brand`}
            >
              {locale === "th" ? "FAQs" : "FAQs"}
            </Link>
            <Link className="hover:text-foreground" href={`/${locale}/contact`}>
              {locale === "th" ? "Get in touch" : "Get in touch"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
