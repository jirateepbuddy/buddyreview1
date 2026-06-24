import type { BlogCategory, BlogPageContent, BlogPost } from "@/types/content";

export const blogCategories: BlogCategory[] = [
  {
    slug: "strategy",
    label: { th: "กลยุทธ์แคมเปญ", en: "Campaign Strategy" },
    description: {
      th: "แนวทางวางแผน Influencer Marketing ให้เชื่อมเป้าหมายธุรกิจ กลุ่มเป้าหมาย และการวัดผล",
      en: "Planning guidance for connecting influencer marketing to business goals, audiences, and measurement."
    }
  },
  {
    slug: "creator-insights",
    label: { th: "Creator Insights", en: "Creator Insights" },
    description: {
      th: "อินไซต์สำหรับเลือกครีเอเตอร์ เข้าใจบทบาทคอนเทนต์ และออกแบบบรีฟให้ทำงานได้จริง",
      en: "Insights for selecting creators, clarifying content roles, and shaping workable campaign briefs."
    }
  },
  {
    slug: "measurement",
    label: { th: "การวัดผล", en: "Measurement" },
    description: {
      th: "มุมมองการอ่านผลลัพธ์จากคอนเทนต์ ครีเอเตอร์ และช่องทางโซเชียลเพื่อปรับแคมเปญต่อ",
      en: "Ways to read creator, content, and social performance so campaigns can improve."
    }
  }
];

export const blogPageContent: BlogPageContent = {
  slug: "blog",
  hero: {
    eyebrow: { th: "Insights", en: "Insights" },
    title: { th: "บทความและอินไซต์ Influencer Marketing", en: "Influencer Marketing Insights" },
    description: {
      th: "รวมกรอบคิด เคสเลิร์นนิ่ง และแนวทางวางแผนแคมเปญสำหรับแบรนด์ที่ต้องการทำงานกับครีเอเตอร์อย่างมีระบบ",
      en: "Frameworks, learnings, and campaign planning guidance for brands working with creators more intentionally."
    },
    primaryCta: { label: { th: "ปรึกษาแคมเปญ", en: "Plan a Campaign" }, href: "/contact" },
    secondaryCta: { label: { th: "ดูบริการ", en: "View Services" }, href: "/services" }
  },
  seo: {
    title: { th: "บทความ Influencer Marketing | Buddy Review", en: "Influencer Marketing Insights | Buddy Review" },
    description: {
      th: "บทความ กลยุทธ์ และอินไซต์สำหรับแบรนด์ที่ต้องการทำ Influencer Marketing, UGC และ Social Campaign กับ Buddy Review",
      en: "Articles, strategy, and insights for brands planning influencer marketing, UGC, and social campaigns with Buddy Review."
    },
    canonicalPath: "/blog",
    keywords: ["Influencer Marketing", "Buddy Review", "Creator Marketing", "UGC", "Social Media"]
  },
  intro: {
    title: { th: "Blog / Industry Insights", en: "Blog / Industry Insights" },
    description: {
      th: "คอนเทนต์ในหมวดนี้ถูกจัดให้ทีมแบรนด์สามารถนำไปใช้คุยเป้าหมาย เลือกครีเอเตอร์ และกำหนดตัวชี้วัดก่อนเริ่มงานจริง",
      en: "These articles help brand teams align goals, choose creators, and set practical metrics before execution starts."
    }
  },
  categories: blogCategories,
  featuredLabel: { th: "บทความแนะนำ", en: "Featured Insight" },
  listingCta: {
    title: { th: "อยากเปลี่ยนอินไซต์เป็นแผนแคมเปญ?", en: "Turn These Insights Into a Campaign Plan?" },
    description: {
      th: "คุยกับทีม Buddy Review เพื่อออกแบบกลยุทธ์ เลือกครีเอเตอร์ และวางระบบวัดผลให้เหมาะกับเป้าหมายของแบรนด์",
      en: "Talk with Buddy Review about strategy, creator selection, and measurement design for your brand goals."
    },
    primaryCta: { label: { th: "ติดต่อทีมงาน", en: "Contact Us" }, href: "/contact" },
    secondaryCta: { label: { th: "ดูบริการทั้งหมด", en: "Explore Services" }, href: "/services" }
  }
};

export const blogPosts: BlogPost[] = [
  {
    slug: "influencer-mapping-canvas",
    status: "published",
    categorySlug: "strategy",
    category: { th: "กลยุทธ์แคมเปญ", en: "Campaign Strategy" },
    title: {
      th: "วิธีเลือกอินฟลูเอนเซอร์ที่ใช่สำหรับแบรนด์ ด้วย Influencer Mapping Canvas",
      en: "How to Choose the Right Influencer for Your Brand with Influencer Mapping Canvas"
    },
    excerpt: {
      th: "Framework การเลือก Influencer ให้ตรงกลุ่มเป้าหมายและวัตถุประสงค์แบรนด์",
      en: "A framework for selecting influencers that match brand audiences and objectives."
    },
    dek: {
      th: "ก่อนเลือกครีเอเตอร์ แบรนด์ควรมีกรอบคิดที่เชื่อมเป้าหมายแคมเปญ กลุ่มเป้าหมาย และบทบาทของคอนเทนต์เข้าด้วยกัน",
      en: "Before choosing creators, brands should use a framework that connects campaign goals, target audiences, and content roles."
    },
    author: {
      name: "Buddy Review Team",
      role: { th: "ทีมกลยุทธ์ Influencer Marketing", en: "Influencer Marketing Strategy Team" }
    },
    readingTimeMinutes: 5,
    publishedAt: "2026-05-01",
    updatedAt: "2026-05-01",
    tags: [
      { th: "Influencer Marketing", en: "Influencer Marketing" },
      { th: "Creator Selection", en: "Creator Selection" },
      { th: "Campaign Planning", en: "Campaign Planning" }
    ],
    featured: true,
    audience: {
      th: "เหมาะสำหรับทีมแบรนด์ที่กำลังคัดเลือกครีเอเตอร์หรือเตรียมบรีฟแคมเปญใหม่",
      en: "For brand teams selecting creators or preparing a new campaign brief."
    },
    keyTakeaways: [
      {
        th: "แยกบทบาทครีเอเตอร์ตามเป้าหมาย เช่น Awareness, Consideration, Conversion หรือ Community",
        en: "Map creator roles to goals such as awareness, consideration, conversion, or community."
      },
      {
        th: "ดูความสอดคล้องของผู้ติดตาม น้ำเสียงคอนเทนต์ และบริบทการใช้งานจริง ไม่ใช่ดูแค่ยอดผู้ติดตาม",
        en: "Evaluate audience fit, content voice, and usage context, not only follower count."
      },
      {
        th: "กำหนด KPI ให้สัมพันธ์กับหน้าที่ของคอนเทนต์แต่ละชิ้น",
        en: "Set KPIs that match the role of each content asset."
      }
    ],
    article: {
      intro: {
        th: "Influencer Mapping Canvas คือกรอบคิดที่ช่วยให้ทีมแบรนด์เห็นภาพว่าควรใช้ครีเอเตอร์แบบไหน ทำคอนเทนต์เพื่ออะไร และต้องวัดผลอย่างไรตั้งแต่ก่อนเริ่มแคมเปญ",
        en: "The Influencer Mapping Canvas helps brand teams clarify which creators to use, what each content piece should achieve, and how performance should be measured before a campaign starts."
      },
      sections: [
        {
          id: "define-campaign-role",
          title: { th: "เริ่มจากบทบาทของแคมเปญ", en: "Start With the Campaign Role" },
          description: {
            th: "แคมเปญบางงานต้องการการรับรู้ บางงานต้องการทดลองใช้ บางงานต้องการรีวิวที่ตอบข้อสงสัย การระบุบทบาทก่อนจะช่วยให้การเลือกครีเอเตอร์ไม่กระจายเกินไป",
            en: "Some campaigns need awareness, some need trial, and some need reviews that answer objections. Defining the role first keeps creator selection focused."
          },
          bullets: [
            { th: "Awareness: ใช้ครีเอเตอร์ที่เข้าถึงกลุ่มใหญ่และเล่าเรื่องง่าย", en: "Awareness: prioritize reach and simple storytelling." },
            { th: "Consideration: ใช้คอนเทนต์ที่อธิบายประสบการณ์จริงและตอบคำถาม", en: "Consideration: use content that explains real experience and answers questions." },
            { th: "Conversion: วางข้อเสนอ ลิงก์ หรือช่องทางติดต่อให้ชัด", en: "Conversion: make offers, links, or contact paths clear." }
          ]
        },
        {
          id: "match-creator-fit",
          title: { th: "จับคู่ครีเอเตอร์กับผู้ชมและบริบท", en: "Match Creators With Audience and Context" },
          description: {
            th: "ครีเอเตอร์ที่ดีสำหรับแคมเปญหนึ่งอาจไม่เหมาะกับอีกแคมเปญ ต้องดูความใกล้เคียงของผู้ชม ประเภทคอนเทนต์ และความน่าเชื่อถือในหมวดสินค้านั้น",
            en: "A strong creator for one campaign may not fit another. Review audience overlap, content format, and category credibility together."
          }
        },
        {
          id: "connect-measurement",
          title: { th: "เชื่อมการวัดผลกับหน้าที่ของคอนเทนต์", en: "Connect Measurement to Content Jobs" },
          description: {
            th: "อย่าใช้ KPI ชุดเดียวกับทุกโพสต์ คอนเทนต์สร้างการรับรู้ควรอ่านผลต่างจากคอนเทนต์รีวิวเชิงลึกหรือคอนเทนต์กระตุ้นให้ติดต่อ",
            en: "Avoid one KPI set for every post. Awareness content should be read differently from deep review content or conversion-led assets."
          }
        }
      ],
      conclusion: {
        th: "เมื่อทีมเริ่มจากบทบาทของแคมเปญ การเลือกครีเอเตอร์และการวัดผลจะชัดขึ้น ทำให้บรีฟทำงานได้จริงและลดการตัดสินใจจากความรู้สึก",
        en: "When teams start with the campaign role, creator selection and measurement become clearer, making briefs more usable and decisions less subjective."
      }
    },
    relatedServiceSlugs: ["influencer-marketing", "campaign-strategy"],
    cta: {
      title: { th: "ต้องการช่วย Mapping ครีเอเตอร์สำหรับแบรนด์?", en: "Need Help Mapping Creators for Your Brand?" },
      description: {
        th: "ทีม Buddy Review ช่วยวางกรอบกลยุทธ์ คัดเลือกครีเอเตอร์ และออกแบบบรีฟให้เหมาะกับเป้าหมายแคมเปญ",
        en: "Buddy Review can help shape strategy, shortlist creators, and build briefs around your campaign goals."
      },
      primaryCta: { label: { th: "คุยเรื่องแคมเปญ", en: "Discuss a Campaign" }, href: "/contact" },
      secondaryCta: { label: { th: "ดูบริการ", en: "View Services" }, href: "/services" }
    },
    seo: {
      title: { th: "Influencer Mapping Canvas", en: "Influencer Mapping Canvas" },
      description: {
        th: "วิธีคิดในการเลือกครีเอเตอร์สำหรับแคมเปญ Influencer Marketing",
        en: "How to approach creator selection for influencer marketing campaigns."
      },
      canonicalPath: "/blog/influencer-mapping-canvas",
      keywords: ["Influencer Mapping", "Creator Selection", "Influencer Marketing Strategy"]
    }
  },
  {
    slug: "social-media-insights-2026",
    status: "published",
    categorySlug: "measurement",
    category: { th: "การวัดผล", en: "Measurement" },
    title: {
      th: "อินไซต์โซเชียลมีเดีย 2025 ที่ครีเอเตอร์ต้องรู้! เจาะลึกทุกแพลตฟอร์มดัง",
      en: "Social Media Insights 2025 Creators Need to Know! A Deep Dive Into Major Platforms"
    },
    excerpt: {
      th: "วิเคราะห์เทรนด์โซเชียลมีเดียและพฤติกรรมแพลตฟอร์มปี 2025",
      en: "Analyzing social media trends and platform behavior in 2025."
    },
    dek: {
      th: "เมื่อแพลตฟอร์มและพฤติกรรมผู้ชมเปลี่ยนเร็ว ทีมครีเอเตอร์และแบรนด์ต้องอ่านอินไซต์ให้เชื่อมกับการตัดสินใจจริง ไม่ใช่ดูตัวเลขแยกส่วน",
      en: "As platforms and audience behavior change quickly, creators and brands need insights that support real decisions, not isolated metrics."
    },
    author: {
      name: "Buddy Review Team",
      role: { th: "ทีมวางแผนคอนเทนต์และโซเชียล", en: "Content and Social Planning Team" }
    },
    readingTimeMinutes: 4,
    publishedAt: "2026-04-15",
    updatedAt: "2026-04-15",
    tags: [
      { th: "Social Media", en: "Social Media" },
      { th: "Content Performance", en: "Content Performance" },
      { th: "Creator Insights", en: "Creator Insights" }
    ],
    audience: {
      th: "เหมาะสำหรับทีมการตลาดที่ต้องอ่านผลคอนเทนต์และวางแผนแคมเปญรอบถัดไป",
      en: "For marketing teams reading content performance and planning the next campaign cycle."
    },
    keyTakeaways: [
      {
        th: "ดูคุณภาพของ Engagement ควบคู่กับจำนวน เพื่อแยกความสนใจจริงออกจากตัวเลขผิวเผิน",
        en: "Read engagement quality alongside volume to separate real interest from surface-level numbers."
      },
      {
        th: "คอนเทนต์จากครีเอเตอร์ควรถูกใช้เป็นแหล่งเรียนรู้เรื่องภาษาและ pain point ของลูกค้า",
        en: "Creator content should also be used as a learning source for customer language and pain points."
      },
      {
        th: "การวัดผลควรช่วยตัดสินใจเรื่องครีเอเตอร์ รูปแบบคอนเทนต์ และช่องทางต่อไป",
        en: "Measurement should guide decisions on creators, content formats, and next channels."
      }
    ],
    article: {
      intro: {
        th: "Social Media Insights ที่มีประโยชน์ไม่ใช่แค่รายงานว่าตัวเลขเพิ่มหรือลด แต่ต้องช่วยตอบว่าควรปรับครีเอเตอร์ คอนเทนต์ หรือข้อเสนออย่างไรในแคมเปญถัดไป",
        en: "Useful social media insights do more than report whether numbers went up or down. They show how to adjust creators, content, or offers in the next campaign."
      },
      sections: [
        {
          id: "facebook-policy",
          title: {
            th: "อัปเดตกฎข้อห้ามโฆษณาบน Facebook รู้ไว้ถ้าไม่อยากโดนแบน",
            en: "Facebook ad restrictions: know them to avoid getting banned"
          },
          description: {
            th: "แนวทางทำ Facebook Ads ให้ถูกต้องและปลอดภัยจากการโดนแบน",
            en: "Guidance for running Facebook Ads safely and within policy."
          }
        },
        {
          id: "social-media-trends-2025",
          title: {
            th: "อินไซต์โซเชียลมีเดีย 2025 ที่ครีเอเตอร์ต้องรู้! เจาะลึกทุกแพลตฟอร์มดัง",
            en: "Social Media Insights 2025 Creators Need to Know! A deep dive into major platforms"
          },
          description: {
            th: "วิเคราะห์เทรนด์โซเชียลมีเดียและพฤติกรรมแพลตฟอร์มปี 2025",
            en: "An analysis of 2025 social media trends and platform behavior."
          }
        },
        {
          id: "influencer-mapping-canvas",
          title: {
            th: "วิธีเลือกอินฟลูเอนเซอร์ที่ใช่สำหรับแบรนด์ ด้วย Influencer Mapping Canvas",
            en: "How to choose the right influencer for your brand with Influencer Mapping Canvas"
          },
          description: {
            th: "Framework การเลือก Influencer ให้ตรงกลุ่มเป้าหมายและวัตถุประสงค์แบรนด์",
            en: "A framework for selecting influencers that match brand audiences and objectives."
          }
        }
      ],
      conclusion: {
        th: "แบรนด์และครีเอเตอร์ที่อ่านอินไซต์เป็น จะวางแผนแคมเปญได้แม่นขึ้น เพราะทุกคอนเทนต์กลายเป็นข้อมูลสำหรับการตัดสินใจรอบถัดไป",
        en: "Brands and creators that read insights well can plan more accurately because every content asset becomes input for the next decision."
      }
    },
    relatedServiceSlugs: ["social-media-campaign", "ugc-content"],
    cta: {
      title: { th: "อยากอ่านผลแคมเปญให้เป็นแผนต่อ?", en: "Want to Turn Campaign Results Into the Next Plan?" },
      description: {
        th: "Buddy Review ช่วยสรุปอินไซต์จากครีเอเตอร์ คอนเทนต์ และแพลตฟอร์ม เพื่อออกแบบแคมเปญรอบต่อไปอย่างเป็นระบบ",
        en: "Buddy Review helps translate creator, content, and platform insights into a more systematic next campaign."
      },
      primaryCta: { label: { th: "ติดต่อทีมงาน", en: "Contact Us" }, href: "/contact" },
      secondaryCta: { label: { th: "ดูบริการ", en: "View Services" }, href: "/services" }
    },
    seo: {
      title: { th: "Social Media Insights 2026", en: "Social Media Insights 2026" },
      description: {
        th: "อินไซต์โซเชียลมีเดียสำหรับการวางแผนการตลาดและ Influencer Marketing",
        en: "Social media insights for marketing and influencer campaign planning."
      },
      canonicalPath: "/blog/social-media-insights-2026",
      keywords: ["Social Media Insights", "Content Performance", "Influencer Marketing"]
    }
  }
];
