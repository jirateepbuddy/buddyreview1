import type { SeoFields } from "@/types/seo";

export const legalSeo: Record<"privacyPolicy" | "termsOfService", SeoFields> = {
  privacyPolicy: {
    title: { th: "นโยบายความเป็นส่วนตัว", en: "Privacy Policy" },
    description: {
      th: "นโยบายความเป็นส่วนตัวของ Buddy Review เนื้อหานี้ต้องผ่านการตรวจทานทางกฎหมายก่อนใช้งานจริง",
      en: "Buddy Review privacy policy. This content requires legal review before production use."
    },
    canonicalPath: "/privacy-policy"
  },
  termsOfService: {
    title: { th: "ข้อกำหนดการใช้งาน", en: "Terms of Service" },
    description: {
      th: "ข้อกำหนดการใช้งานของ Buddy Review เนื้อหานี้ต้องผ่านการตรวจทานทางกฎหมายก่อนใช้งานจริง",
      en: "Buddy Review terms of service. This content requires legal review before production use."
    },
    canonicalPath: "/terms-of-service"
  }
};
