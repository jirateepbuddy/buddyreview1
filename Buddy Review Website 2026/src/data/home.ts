import type { ContentBlock, Metric, PageContent } from "@/types/content";

export const homeContent: PageContent & {
  positioning: ContentBlock;
  values: ContentBlock[];
  metrics: Metric[];
} = {
  slug: "home",
  hero: {
    title: {
      th: "Data-Powered Influencer Marketing for Measurable Growth",
      en: "Data-Powered Influencer Marketing for Measurable Growth"
    },
    description: {
      th: "From strategy to insight, we turn influence into impact.",
      en: "From strategy to insight, we turn influence into impact."
    },
    primaryCta: {
      label: { th: "I'm Brand", en: "I'm Brand" },
      href: "/contact"
    },
    secondaryCta: {
      label: { th: "I'm Influencer", en: "I'm Influencer" },
      href: "/influencer-network"
    }
  },
  positioning: {
    title: {
      th: "Your Trusted Partner in Thailand’s Influencer Marketing Landscape",
      en: "Your Trusted Partner in Thailand’s Influencer Marketing Landscape"
    },
    description: {
      th: "ผู้นำด้าน Influencer Marketing ในไทย ที่พร้อมอยู่เคียงข้างคุณทุกขั้นตอน เปลี่ยนวิสัยทัศน์ของคุณให้เป็นจริงด้วยโซลูชันที่เข้าถึงกลุ่มเป้าหมายอย่างมีประสิทธิภาพ",
      en: "A trusted leader in Thailand’s influencer marketing landscape, helping turn vision into performance through solutions that reach the right audience."
    }
  },
  values: [
    {
      title: { th: "Built on Clarity", en: "Built on Clarity" },
      description: {
        th: "ทำงานเป็นระบบที่ชัดเจนตามมาตรฐาน",
        en: "Structured workflow and transparency"
      }
    },
    {
      title: {
        th: "Teamwork with Intelligence",
        en: "Teamwork with Intelligence"
      },
      description: {
        th: "ทีมที่เข้าใจ ทำให้ทุกแคมเปญสำเร็จ",
        en: "Strategic collaboration"
      }
    },
    {
      title: { th: "Data-Driven Precision", en: "Data-Driven Precision" },
      description: {
        th: "เทคโนโลยีช่วยให้คุณตัดสินใจง่ายขึ้น",
        en: "Technology and analytics"
      }
    },
    {
      title: { th: "Success, Delivered", en: "Success, Delivered" },
      description: {
        th: "ทุกแคมเปญ มุ่งสู่ความสำเร็จที่ชัดเจน",
        en: "Performance-focused execution"
      }
    }
  ],
  metrics: [
    {
      value: "1,000+",
      label: { th: "ลูกค้าที่ไว้วางใจ", en: "trusted clients" }
    },
    {
      value: "4,000+",
      label: { th: "แคมเปญที่ส่งมอบ", en: "campaigns delivered" }
    },
    {
      value: "1,000,000+",
      label: { th: "เครือข่ายอินฟลูเอนเซอร์", en: "influencer network" }
    }
  ],
  seo: {
    title: {
      th: "Buddy Review | Influencer Marketing Agency Thailand",
      en: "Buddy Review | Influencer Marketing Agency Thailand"
    },
    description: {
      th: "Buddy Review คือ Influencer Marketing Agency ในไทยที่ช่วยแบรนด์เติบโตด้วยแคมเปญครีเอเตอร์ที่วัดผลได้",
      en: "Buddy Review is a Thailand influencer marketing agency helping brands grow through measurable creator campaigns."
    },
    canonicalPath: "/"
  }
};
