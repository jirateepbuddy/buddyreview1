import { Mail, MapPin, Phone } from "lucide-react";
import { MotionFadeUp } from "@/components/motion/MotionPreset";
import type { Locale } from "@/config/locales";
import type { contactContent } from "@/data/contact";

type ContactInfoSectionProps = {
  contact: typeof contactContent.contact;
  locale: Locale;
};

export function ContactInfoSection({
  contact,
  locale
}: ContactInfoSectionProps) {
  const items = [
    {
      icon: Phone,
      title: locale === "th" ? "โทร" : "Phone",
      value: contact.phone,
      href: `tel:${contact.phone.replaceAll("-", "")}`
    },
    {
      icon: Mail,
      title: locale === "th" ? "อีเมล" : "Email",
      value: contact.emails.join(", "),
      href: `mailto:${contact.emails[0]}`
    },
    {
      icon: MapPin,
      title: locale === "th" ? "ออฟฟิศ" : "Office",
      value: contact.address
    }
  ];

  return (
    <section className="border-border border-b py-16 md:py-24">
      <div className="section-shell">
        <MotionFadeUp className="mb-10 max-w-3xl">
          <p className="text-primary mb-3 text-sm font-semibold tracking-normal uppercase">
            {locale === "th" ? "Contact channels" : "Contact channels"}
          </p>
          <h2 className="text-3xl leading-tight font-semibold md:text-5xl">
            {locale === "th"
              ? "ช่องทางติดต่อทีม Buddy Review"
              : "Reach the Buddy Review team"}
          </h2>
        </MotionFadeUp>
        <div className="editorial-panel overflow-hidden rounded-[1.35rem]">
          {items.map((item) => {
            const Icon = item.icon;
            const content = (
              <div className="grid gap-5 border-b border-white/10 p-5 transition-colors last:border-b-0 hover:bg-white/[0.035] md:grid-cols-[3rem_0.22fr_1fr] md:items-center">
                <Icon className="text-brand-pink size-5" />
                <p className="text-primary text-sm font-semibold">
                  {item.title}
                </p>
                <p className="text-muted-foreground text-base leading-7 break-words">
                  {item.value}
                </p>
              </div>
            );

            return item.href ? (
              <a href={item.href} key={item.title}>
                {content}
              </a>
            ) : (
              <div key={item.title}>{content}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
