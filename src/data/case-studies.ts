import type { CaseStudiesPageContent, CaseStudy } from "@/types/content";

export const caseStudiesContent: CaseStudiesPageContent = {
  slug: "case-studies",
  hero: {
    eyebrow: { th: "Case Studies", en: "Case Studies" },
    title: { th: "ผลงานแคมเปญที่วัดผลได้", en: "Campaign proof with measurable outcomes" },
    description: {
      th: "ตัวอย่างแคมเปญที่ Buddy Review ใช้กลยุทธ์ครีเอเตอร์ การบริหารงาน และข้อมูลเพื่อสร้างผลลัพธ์ให้แบรนด์",
      en: "Selected campaigns where Buddy Review used creator strategy, management, and data to produce brand outcomes."
    },
    primaryCta: {
      label: { th: "คุยเรื่องแคมเปญ", en: "Plan a campaign" },
      href: "/contact"
    },
    secondaryCta: {
      label: { th: "ดูบริการ", en: "Explore services" },
      href: "/services"
    }
  },
  overview: {
    title: {
      th: "Proof-led influencer marketing",
      en: "Proof-led influencer marketing"
    },
    description: {
      th: "เราออกแบบเคสให้เห็นทั้งโจทย์ วิธีทำงาน และตัวเลขสำคัญ เพื่อช่วยให้แบรนด์ประเมินแนวทางก่อนเริ่มแคมเปญใหม่",
      en: "Each case highlights the brief, working approach, and key metrics so brands can evaluate campaign direction before starting."
    },
    highlights: [
      {
        label: { th: "Strategy", en: "Strategy" },
        title: { th: "เริ่มจากโจทย์ธุรกิจ", en: "Starts from business objective" },
        description: {
          th: "ทุกเคสถูกเล่าจากเป้าหมายแคมเปญ ไม่ใช่แค่จำนวนโพสต์",
          en: "Each case is framed around the campaign objective, not only post volume."
        }
      },
      {
        label: { th: "Execution", en: "Execution" },
        title: { th: "เห็นวิธีบริหารครีเอเตอร์", en: "Shows creator execution logic" },
        description: {
          th: "แสดงภาพรวมการเลือกแพลตฟอร์ม รูปแบบคอนเทนต์ และการควบคุมคุณภาพ",
          en: "Shows the platform, content format, and quality-control approach."
        }
      },
      {
        label: { th: "Metrics", en: "Metrics" },
        title: { th: "ตัวเลขที่อ่านต่อได้", en: "Metrics brands can read" },
        description: {
          th: "สรุปตัวเลขหลักให้ทีมแบรนด์ใช้เปรียบเทียบกับโจทย์ของตัวเอง",
          en: "Summarizes key numbers brand teams can compare against their own goals."
        }
      }
    ]
  },
  filters: {
    industries: [
      { th: "ทั้งหมด", en: "All" },
      { th: "อาหารและเครื่องดื่ม", en: "Food & Beverage" },
      { th: "บันเทิงและสตรีมมิ่ง", en: "Entertainment & Streaming" },
      { th: "บิวตี้และรีเทล", en: "Beauty & Retail" },
      { th: "สุขภาพและคลินิก", en: "Healthcare & Clinic" }
    ],
    platforms: ["Facebook", "Instagram", "TikTok"]
  },
  listingCta: {
    title: {
      th: "อยากเห็นว่าแคมเปญของคุณควรวัดผลแบบไหน",
      en: "Want to see how your campaign should be measured?"
    },
    description: {
      th: "ส่งโจทย์แคมเปญให้ทีม Buddy Review ช่วยแนะนำ creator mix, platform role และ KPI ที่เหมาะกับแบรนด์",
      en: "Share your brief and Buddy Review can suggest the creator mix, platform role, and KPIs that fit your brand."
    },
    primaryCta: {
      label: { th: "เริ่มคุยกับทีม", en: "Start a conversation" },
      href: "/contact"
    },
    secondaryCta: {
      label: { th: "ดูบริการ", en: "View services" },
      href: "/services"
    }
  },
  seo: {
    title: { th: "Case Studies | Buddy Review", en: "Case Studies | Buddy Review" },
    description: {
      th: "กรณีศึกษาแคมเปญ Influencer Marketing ของ Buddy Review พร้อมตัวเลข Reach, Engagement และผลลัพธ์สำคัญ",
      en: "Buddy Review influencer marketing case studies with reach, engagement, and key campaign outcomes."
    },
    canonicalPath: "/case-studies"
  }
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "nissin",
    brand: "Nissin",
    industry: { th: "อาหารและเครื่องดื่ม", en: "Food & Beverage" },
    summary: {
      th: "Nissin ปลุกกระแสคนหิวบนโซเชียลด้วยรสชาติใหม่ \"ต้มยำกุ้งแซ่บชีส\"",
      en: "Nissin sparked social appetite with the new Tom Yum Goong spicy cheese flavor."
    },
    objective: {
      th: "เพิ่มการมองเห็นสินค้าและกระตุ้นบทสนทนาผ่านคอนเทนต์ที่ดูเป็นธรรมชาติ",
      en: "Increase product visibility and conversation through natural creator content."
    },
    challenge: {
      th: "แบรนด์ต้องการสร้าง awareness ในเวลาจำกัด โดยยังคงทำให้คอนเทนต์ไม่ดูเป็นโฆษณาแข็งเกินไป",
      en: "The brand needed awareness within a limited window while keeping content from feeling overly promotional."
    },
    solution: {
      th: "วาง creator mix ที่เหมาะกับสินค้า พร้อมบรีฟคอนเทนต์ให้เล่า experience และ product cue อย่างชัดเจน",
      en: "Built a creator mix aligned to the product and briefed content around experience-led storytelling and product cues."
    },
    execution: [
      { th: "คัดเลือกครีเอเตอร์ที่เข้ากับหมวดอาหารและไลฟ์สไตล์", en: "Selected creators aligned with food and lifestyle content." },
      { th: "กำหนด content angle ให้เน้นการใช้งานจริงและความน่าลอง", en: "Defined content angles around real usage and product trial." },
      { th: "ติดตามโพสต์และรวบรวม performance หลังเผยแพร่", en: "Tracked published posts and collected performance after launch." }
    ],
    results: [
      { th: "13 Posts", en: "13 Posts" },
      { th: "1.86M Reach", en: "1.86M Reach" },
      { th: "45K Engagement", en: "45K Engagement" }
    ],
    metrics: [
      { value: "13", label: { th: "โพสต์", en: "posts" } },
      { value: "1.86M", label: { th: "Reach", en: "reach" } },
      { value: "45K", label: { th: "Engagement", en: "engagement" } }
    ],
    platforms: ["Facebook", "Instagram", "TikTok"],
    services: ["Influencer Marketing", "Campaign Management", "Data & Analytics"],
    seo: {
      title: { th: "Case Study: Nissin", en: "Case Study: Nissin" },
      description: {
        th: "กรณีศึกษาแคมเปญ Influencer Marketing สำหรับ Nissin",
        en: "Influencer marketing case study for Nissin."
      },
      canonicalPath: "/case-studies/nissin"
    }
  },
  {
    slug: "viu",
    brand: "Viu",
    industry: { th: "บันเทิงและสตรีมมิ่ง", en: "Entertainment & Streaming" },
    summary: {
      th: "อินฟลูเอนเซอร์พลังท้องถิ่น สร้างสีสันให้แคมเปญ “อีสานชมวิว”",
      en: "Local creator power brought colour to the “Isan Chom View” campaign."
    },
    objective: {
      th: "ขยายการรับรู้คอนเทนต์บันเทิงและกระตุ้นให้เกิดการพูดถึงบนโซเชียล",
      en: "Expand awareness for entertainment content and stimulate social conversation."
    },
    challenge: {
      th: "ต้องเลือกครีเอเตอร์ที่เล่าเนื้อหาได้เข้ากับโทนบันเทิงโดยไม่ทำให้ message หลุดจากแบรนด์",
      en: "Needed creators who could speak naturally about entertainment content without losing brand message clarity."
    },
    solution: {
      th: "จับคู่ครีเอเตอร์กับกลุ่มผู้ชมที่สนใจคอนเทนต์ พร้อมกำหนดมุมสื่อสารให้แชร์ง่าย",
      en: "Matched creators to relevant audiences and shaped shareable content angles."
    },
    execution: [
      { th: "เลือกครีเอเตอร์ที่มีฐานผู้ติดตามสนใจความบันเทิง", en: "Selected creators with entertainment-oriented audiences." },
      { th: "กำหนด key message และ posting direction", en: "Defined key messages and posting direction." },
      { th: "รวบรวม reach, engagement และ follower context", en: "Collected reach, engagement, and follower context." }
    ],
    results: [
      { th: "239K Reach", en: "239K Reach" },
      { th: "4.3K Engagement", en: "4.3K Engagement" },
      { th: "956K Combined Followers", en: "956K Combined Followers" }
    ],
    metrics: [
      { value: "239K", label: { th: "Reach", en: "reach" } },
      { value: "4.3K", label: { th: "Engagement", en: "engagement" } },
      { value: "956K", label: { th: "Combined followers", en: "combined followers" } }
    ],
    platforms: ["Facebook", "Instagram"],
    services: ["Strategic Planning", "Influencer Marketing", "Campaign Management"],
    seo: {
      title: { th: "Case Study: Viu", en: "Case Study: Viu" },
      description: {
        th: "กรณีศึกษาแคมเปญ Influencer Marketing สำหรับ Viu",
        en: "Influencer marketing case study for Viu."
      },
      canonicalPath: "/case-studies/viu"
    }
  },
  {
    slug: "watsons",
    brand: "Watsons",
    industry: { th: "บิวตี้และรีเทล", en: "Beauty & Retail" },
    summary: {
      th: "House Brand ปังด้วยพลังอินฟลูฯ บน TikTok & Lemon8",
      en: "House brand growth powered by influencers on TikTok and Lemon8."
    },
    objective: {
      th: "สร้างการมองเห็นในวงกว้างให้แคมเปญรีเทลผ่านครีเอเตอร์จำนวนมาก",
      en: "Build broad visibility for a retail campaign through a scaled creator program."
    },
    challenge: {
      th: "จำนวนครีเอเตอร์มากทำให้ต้องควบคุมบรีฟ คุณภาพคอนเทนต์ และกำหนดเผยแพร่ให้เป็นระบบ",
      en: "Creator volume required disciplined control across brief clarity, content quality, and publishing timeline."
    },
    solution: {
      th: "จัดระบบบรีฟและการประสานงาน เพื่อให้คอนเทนต์จำนวนมากยังรักษา message และคุณภาพได้",
      en: "Set up briefing and coordination workflows so high-volume content could still protect message and quality."
    },
    execution: [
      { th: "จัดการครีเอเตอร์และโพสต์จำนวนมาก", en: "Managed a large creator and post volume." },
      { th: "ตรวจงานก่อนเผยแพร่เพื่อรักษาคุณภาพ", en: "Reviewed content before publishing to protect quality." },
      { th: "สรุปผลตาม reach และ engagement รวม", en: "Summarized performance by total reach and engagement." }
    ],
    results: [
      { th: "220 Posts", en: "220 Posts" },
      { th: "1.2M Reach", en: "1.2M Reach" },
      { th: "12K Engagement", en: "12K Engagement" }
    ],
    metrics: [
      { value: "220", label: { th: "โพสต์", en: "posts" } },
      { value: "1.2M", label: { th: "Reach", en: "reach" } },
      { value: "12K", label: { th: "Engagement", en: "engagement" } }
    ],
    platforms: ["Facebook", "Instagram", "TikTok"],
    services: ["Campaign Management", "Influencer Marketing", "Data & Analytics"],
    seo: {
      title: { th: "Case Study: Watsons", en: "Case Study: Watsons" },
      description: {
        th: "กรณีศึกษาแคมเปญ Influencer Marketing สำหรับ Watsons",
        en: "Influencer marketing case study for Watsons."
      },
      canonicalPath: "/case-studies/watsons"
    }
  },
  {
    slug: "ldc-dental",
    brand: "LDC Dental",
    industry: { th: "สุขภาพและคลินิก", en: "Healthcare & Clinic" },
    summary: {
      th: "รีวิวจัดฟันใสจากอินฟลูฯ สู่กิจกรรมสุดเอ็กซ์คลูซีฟจาก LDC Dental",
      en: "Clear aligner reviews led to an exclusive LDC Dental activation."
    },
    objective: {
      th: "สร้างความน่าเชื่อถือให้บริการสุขภาพผ่านคอนเทนต์จากครีเอเตอร์ที่เหมาะกับกลุ่มเป้าหมาย",
      en: "Build trust for healthcare services through creators matched to the target audience."
    },
    challenge: {
      th: "หมวดสุขภาพต้องสื่อสารอย่างระมัดระวัง เชื่อถือได้ และไม่ทำให้ผู้ชมรู้สึกถูกขายตรงเกินไป",
      en: "Healthcare communication required care, credibility, and a tone that did not feel too sales-driven."
    },
    solution: {
      th: "เลือกครีเอเตอร์ที่เหมาะกับ tone of voice และวาง content direction ให้เน้นประสบการณ์และความมั่นใจ",
      en: "Selected creators with the right tone of voice and shaped content around experience and confidence."
    },
    execution: [
      { th: "กำหนด message ที่เหมาะกับหมวดสุขภาพ", en: "Defined messaging suitable for the healthcare category." },
      { th: "เลือกครีเอเตอร์ที่สร้างความน่าเชื่อถือได้", en: "Selected creators who could build credibility." },
      { th: "วัดผลจาก engagement rate เป็นตัวชี้วัดหลัก", en: "Measured performance primarily through engagement rate." }
    ],
    results: [
      { th: "4.2K Reach", en: "4.2K Reach" },
      { th: "4.2K Engagement", en: "4.2K Engagement" },
      { th: "9.8% Engagement Rate", en: "9.8% Engagement Rate" }
    ],
    metrics: [{ value: "9.8%", label: { th: "Engagement rate", en: "engagement rate" } }],
    platforms: ["Facebook", "Instagram"],
    services: ["Strategic Planning", "Influencer Matching", "Data & Analytics"],
    seo: {
      title: { th: "Case Study: LDC Dental", en: "Case Study: LDC Dental" },
      description: {
        th: "กรณีศึกษาแคมเปญ Influencer Marketing สำหรับ LDC Dental",
        en: "Influencer marketing case study for LDC Dental."
      },
      canonicalPath: "/case-studies/ldc-dental"
    }
  }
];
