import { ContactFormSection } from "@/components/sections/contact/ContactFormSection";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactInfoSection } from "@/components/sections/contact/ContactInfoSection";
import type { Locale } from "@/config/locales";
import { contactContent } from "@/data/contact";

export function ContactPageSections({ locale }: { locale: Locale }) {
  return (
    <>
      <ContactHero
        contact={contactContent.contact}
        hero={contactContent.hero}
        locale={locale}
      />
      <ContactFormSection content={contactContent} locale={locale} />
      <ContactInfoSection contact={contactContent.contact} locale={locale} />
    </>
  );
}
