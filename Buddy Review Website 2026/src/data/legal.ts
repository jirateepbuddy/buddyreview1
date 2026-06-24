import { legalSeo } from "@/data/seo";
import type { LegalPageContent } from "@/types/content";

export const privacyPolicyContent = {
  slug: "privacy-policy",
  hero: {
    eyebrow: {
      th: "เอกสารทางกฎหมาย",
      en: "Legal document"
    },
    title: {
      th: "นโยบายความเป็นส่วนตัว",
      en: "Privacy Policy"
    },
    description: {
      th: "สรุปแนวทางการเก็บ ใช้ และดูแลข้อมูลส่วนบุคคลสำหรับเว็บไซต์ Buddy Review เนื้อหานี้เป็นฉบับร่างเพื่อเตรียมโครงสร้างเว็บไซต์และต้องผ่านการตรวจทานทางกฎหมายก่อนใช้งานจริง",
      en: "A draft summary of how Buddy Review may collect, use, and protect personal data on this website. This placeholder is prepared for website structure and requires legal review before production use."
    }
  },
  seo: legalSeo.privacyPolicy,
  effectiveDate: {
    th: "วันที่มีผล: รอการยืนยันก่อนใช้งานจริง",
    en: "Effective date: To be confirmed before production use"
  },
  reviewNotice: {
    title: {
      th: "ต้องตรวจทานโดยที่ปรึกษากฎหมาย",
      en: "Requires legal review"
    },
    description: {
      th: "ข้อความนี้เป็น placeholder สำหรับการพัฒนาเว็บไซต์ ไม่ใช่คำแนะนำทางกฎหมาย และไม่ควรเผยแพร่เป็นนโยบายฉบับสมบูรณ์จนกว่าจะได้รับการตรวจสอบจากผู้เชี่ยวชาญ",
      en: "This is placeholder website content, not legal advice, and should not be published as the final policy until reviewed by qualified counsel."
    }
  },
  sections: [
    {
      title: { th: "ข้อมูลที่อาจเก็บรวบรวม", en: "Information we may collect" },
      body: [
        {
          th: "เราอาจเก็บข้อมูลที่ผู้ใช้ส่งผ่านแบบฟอร์ม เช่น ชื่อ อีเมล เบอร์โทร บริษัท รายละเอียดแคมเปญ หรือข้อมูลโปรไฟล์ครีเอเตอร์",
          en: "We may collect information submitted through forms, such as name, email, phone number, company, campaign details, or creator profile information."
        },
        {
          th: "เราอาจเก็บข้อมูลเชิงเทคนิคและแหล่งที่มาของการเข้าชม เช่น URL อ้างอิง หน้า landing page และ UTM parameters เพื่อวิเคราะห์ประสิทธิภาพเว็บไซต์",
          en: "We may collect technical and attribution information, such as referrer URL, landing page, and UTM parameters, to understand website performance."
        }
      ]
    },
    {
      title: { th: "วัตถุประสงค์ในการใช้ข้อมูล", en: "How we may use information" },
      body: [
        {
          th: "ข้อมูลอาจถูกใช้เพื่อติดต่อกลับ ประเมินความต้องการแคมเปญ จัดเส้นทาง lead ไปยังทีมที่เกี่ยวข้อง หรือพิจารณาโอกาสสำหรับครีเอเตอร์",
          en: "Information may be used to respond to inquiries, assess campaign needs, route leads to the right team, or review creator opportunities."
        },
        {
          th: "ข้อมูลเชิงวิเคราะห์อาจถูกใช้เพื่อปรับปรุงประสบการณ์เว็บไซต์ วัด conversion และพัฒนาคุณภาพ lead โดยไม่ควรใช้เกินขอบเขตที่จำเป็น",
          en: "Analytics information may be used to improve the website experience, measure conversions, and improve lead quality without exceeding necessary use."
        }
      ]
    },
    {
      title: { th: "การแบ่งปันข้อมูล", en: "Information sharing" },
      body: [
        {
          th: "เราอาจส่งข้อมูลให้ผู้ให้บริการที่ช่วยดำเนินงาน เช่น CRM, analytics, hosting, หรือระบบจัดการ lead ภายใต้ขอบเขตที่เกี่ยวข้องกับบริการ",
          en: "We may share information with service providers that support operations, such as CRM, analytics, hosting, or lead management systems, within the scope of the service."
        }
      ]
    },
    {
      title: { th: "การติดต่อ", en: "Contact" },
      body: [
        {
          th: "หากมีคำถามเกี่ยวกับนโยบายนี้ โปรดติดต่อทีม Buddy Review ผ่านช่องทางที่ระบุในหน้า Contact",
          en: "For questions about this policy, please contact the Buddy Review team through the channels listed on the Contact page."
        }
      ]
    }
  ]
} as const satisfies LegalPageContent;

export const termsOfServiceContent = {
  slug: "terms-of-service",
  hero: {
    eyebrow: {
      th: "เอกสารทางกฎหมาย",
      en: "Legal document"
    },
    title: {
      th: "ข้อกำหนดการใช้งาน",
      en: "Terms of Service"
    },
    description: {
      th: "ข้อกำหนดฉบับร่างสำหรับการใช้งานเว็บไซต์ Buddy Review เนื้อหานี้จัดทำเพื่อเตรียมโครงสร้างเว็บไซต์และต้องผ่านการตรวจทานทางกฎหมายก่อนเผยแพร่จริง",
      en: "Draft terms for using the Buddy Review website. This placeholder is prepared for website structure and requires legal review before production use."
    }
  },
  seo: legalSeo.termsOfService,
  effectiveDate: {
    th: "วันที่มีผล: รอการยืนยันก่อนใช้งานจริง",
    en: "Effective date: To be confirmed before production use"
  },
  reviewNotice: {
    title: {
      th: "ต้องตรวจทานโดยที่ปรึกษากฎหมาย",
      en: "Requires legal review"
    },
    description: {
      th: "ข้อความนี้เป็น placeholder สำหรับการพัฒนาเว็บไซต์ ไม่ใช่ข้อกำหนดทางกฎหมายฉบับสมบูรณ์ และควรได้รับการตรวจสอบก่อนใช้งานจริง",
      en: "This is placeholder website content, not final legal terms, and should be reviewed before production use."
    }
  },
  sections: [
    {
      title: { th: "การใช้งานเว็บไซต์", en: "Use of the website" },
      body: [
        {
          th: "ผู้ใช้ควรใช้งานเว็บไซต์นี้เพื่อศึกษาข้อมูลบริการ ติดต่อทีม Buddy Review ส่งบรีฟแคมเปญ หรือสมัครเข้าร่วมเครือข่ายครีเอเตอร์ตามช่องทางที่กำหนด",
          en: "Users should use this website to learn about services, contact Buddy Review, submit campaign briefs, or apply to join the creator network through the provided channels."
        }
      ]
    },
    {
      title: { th: "ข้อมูลที่ผู้ใช้ส่งให้เรา", en: "Information submitted by users" },
      body: [
        {
          th: "ผู้ใช้รับรองว่าข้อมูลที่ส่งผ่านแบบฟอร์มมีความถูกต้องตามสมควร และไม่ละเมิดสิทธิของบุคคลอื่น",
          en: "Users represent that information submitted through forms is reasonably accurate and does not infringe the rights of others."
        }
      ]
    },
    {
      title: { th: "ทรัพย์สินทางปัญญา", en: "Intellectual property" },
      body: [
        {
          th: "ชื่อ เครื่องหมายการค้า เนื้อหา ภาพ และองค์ประกอบต่าง ๆ บนเว็บไซต์เป็นของ Buddy Review หรือผู้ให้สิทธิที่เกี่ยวข้อง เว้นแต่ระบุไว้เป็นอย่างอื่น",
          en: "Names, trademarks, content, visuals, and website elements belong to Buddy Review or relevant licensors unless otherwise stated."
        }
      ]
    },
    {
      title: { th: "ข้อจำกัดความรับผิด", en: "Limitation of liability" },
      body: [
        {
          th: "ข้อมูลบนเว็บไซต์จัดทำเพื่อการสื่อสารทางธุรกิจทั่วไป ไม่ควรถูกตีความเป็นคำรับประกันผลลัพธ์ของแคมเปญจนกว่าจะมีข้อตกลงเป็นลายลักษณ์อักษร",
          en: "Website information is provided for general business communication and should not be interpreted as a guarantee of campaign results unless agreed in writing."
        }
      ]
    },
    {
      title: { th: "การติดต่อ", en: "Contact" },
      body: [
        {
          th: "หากมีคำถามเกี่ยวกับข้อกำหนดนี้ โปรดติดต่อทีม Buddy Review ผ่านช่องทางที่ระบุในหน้า Contact",
          en: "For questions about these terms, please contact the Buddy Review team through the channels listed on the Contact page."
        }
      ]
    }
  ]
} as const satisfies LegalPageContent;
