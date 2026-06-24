import type { ServicesPageContent } from "@/types/content";

export const servicesContent: ServicesPageContent = {
  slug: "services",
  hero: {
    eyebrow: {
      th: "แคมเปญอินฟลูเอนเซอร์ที่เราพร้อมดูแลคุณในทุกขั้นตอนอย่างเหนือระดับ",
      en: "Influencer campaigns managed with end-to-end precision."
    },
    title: {
      th: "มากกว่ากลยุทธ์ คือพาแบรนด์ไปถึงเป้าหมาย",
      en: "Not Just Strategies. Execution That Delivers."
    },
    description: {
      th: "บริการ Influencer Marketing แบบครบวงจรที่ผสานกลยุทธ์ ครีเอเตอร์ เทคโนโลยี และการวัดผล เพื่อให้แคมเปญเดินหน้าได้จริงตั้งแต่บรีฟแรกจนถึงรีพอร์ตสุดท้าย",
      en: "Full-service influencer marketing that connects strategy, creators, technology, and measurement from first brief to final report."
    },
    primaryCta: {
      label: { th: "ปรึกษาแคมเปญ", en: "Plan a campaign" },
      href: "/contact"
    },
    secondaryCta: {
      label: { th: "ดูเครือข่ายครีเอเตอร์", en: "Explore creator network" },
      href: "/influencer-network"
    }
  },
  overview: {
    eyebrow: { th: "What We Offer", en: "What We Offer" },
    title: {
      th: "ทุกกลยุทธ์ต่อยอดด้วยดาต้าและทีมงานมืออาชีพ",
      en: "Every strategy is powered by data and a professional campaign team."
    },
    description: {
      th: "เพื่อให้แคมเปญของคุณไปถึงผลลัพธ์ที่วางไว้ เราดูแลตั้งแต่การวางแผน คัดเลือกอินฟลูเอนเซอร์ ไปจนถึงการวัดผลแบบเรียลไทม์",
      en: "We support campaign planning, influencer selection, operations, optimization, and real-time measurement so every campaign can move toward the intended result."
    },
    highlights: [
      {
        label: { th: "01", en: "01" },
        title: {
          th: "กลยุทธ์แม่นยำ",
          en: "Precise strategy"
        },
        description: {
          th: "ออกแบบแคมเปญจากข้อมูลเชิงลึก เพื่อผลลัพธ์ที่ตรงเป้าและวัดผลได้จริง",
          en: "Build campaigns from clear insights so outcomes are focused and measurable."
        }
      },
      {
        label: { th: "02", en: "02" },
        title: {
          th: "คัดอินฟลูเอนเซอร์ด้วย AI",
          en: "AI-assisted influencer selection"
        },
        description: {
          th: "เลือกอินฟลูเอนเซอร์ที่ใช่ที่สุดด้วยระบบ AI เพื่อเข้าถึงกลุ่มเป้าหมายอย่างแม่นยำ",
          en: "Use AI-assisted matching to select creators that fit the target audience and campaign goal."
        }
      },
      {
        label: { th: "03", en: "03" },
        title: {
          th: "ดูแลครบวงจร",
          en: "End-to-end management"
        },
        description: {
          th: "ทีมงานมืออาชีพจัดการทุกขั้นตอนตั้งแต่เริ่มวางแผนจนจบแคมเปญ",
          en: "A professional team manages the campaign from planning through completion."
        }
      },
      {
        label: { th: "04", en: "04" },
        title: {
          th: "งบคุ้มค่า",
          en: "Budget efficiency"
        },
        description: {
          th: "ตัดสินใจบนพื้นฐานข้อมูล ช่วยเพิ่มประสิทธิภาพและผลตอบแทนสูงสุด",
          en: "Make data-based decisions that improve efficiency and return on budget."
        }
      },
      {
        label: { th: "05", en: "05" },
        title: {
          th: "วัดผลเรียลไทม์",
          en: "Real-time measurement"
        },
        description: {
          th: "ติดตามและสรุปผลผ่านแดชบอร์ดแบบเรียลไทม์ ชัดเจนทุกมิติ",
          en: "Track and summarize performance through a real-time dashboard across key dimensions."
        }
      }
    ]
  },
  services: [
    {
      slug: "campaign-reviews",
      eyebrow: { th: "Our Services", en: "Our Services" },
      title: { th: "Campaign Reviews", en: "Campaign Reviews" },
      summary: {
        th: "รีวิวสินค้าและบริการผ่านอินฟลูเอนเซอร์ที่ใช่ พร้อมสื่อสารข้อความและจุดเด่นของแบรนด์ได้อย่างมีประสิทธิภาพ เปลี่ยนให้ทุกความสนใจเป็นยอดขาย",
        en: "Product and service reviews through the right influencers, communicating brand messages and selling points effectively to turn attention into sales."
      },
      deliverables: [
        { th: "Influencer review content", en: "Influencer review content" },
        { th: "Key message brief", en: "Key message brief" }
      ],
      idealFor: [
        { th: "รีวิวสินค้า", en: "Product reviews" },
        { th: "สร้างความเชื่อมั่น", en: "Trust building" }
      ]
    },
    {
      slug: "social-challenges",
      eyebrow: { th: "Our Services", en: "Our Services" },
      title: { th: "Social Challenges", en: "Social Challenges" },
      summary: {
        th: "โดดเด่นเหนือใครด้วยชาเลนจ์สนุก ๆ ที่ดึงให้ผู้คนเข้ามามีส่วนร่วมแบบออร์แกนิค ช่วยให้แบรนด์เป็นที่น่าจดจำ",
        en: "Create memorable social challenges that invite organic participation and make the brand stand out."
      },
      deliverables: [
        { th: "Challenge concept", en: "Challenge concept" },
        { th: "Creator participation plan", en: "Creator participation plan" }
      ],
      idealFor: [
        { th: "Engagement", en: "Engagement" },
        { th: "Brand buzz", en: "Brand buzz" }
      ]
    },
    {
      slug: "product-seeding",
      eyebrow: { th: "Our Services", en: "Our Services" },
      title: { th: "Product Seeding", en: "Product Seeding" },
      summary: {
        th: "สร้างกระแสให้สินค้าผ่านคอมเมนต์และรีวิวจำนวนมากอย่างเป็นธรรมชาติ ช่วยเพิ่ม Social Proof ทำให้แบรนด์ดูมีความน่าเชื่อถือและกระตุ้นการตัดสินใจซื้อ",
        en: "Build natural product momentum through comments and reviews, increasing social proof and purchase confidence."
      },
      deliverables: [
        { th: "Seeding list", en: "Seeding list" },
        { th: "Review tracking", en: "Review tracking" }
      ],
      idealFor: [
        { th: "Social proof", en: "Social proof" },
        { th: "Product launch", en: "Product launch" }
      ]
    },
    {
      slug: "livestream-affiliate",
      eyebrow: { th: "Our Services", en: "Our Services" },
      title: { th: "Livestream & Affiliate", en: "Livestream & Affiliate" },
      summary: {
        th: "คอนเทนต์ที่ออกแบบมาเพื่อสร้างผลลัพธ์ด้านยอดขาย โดยตรงจากอินฟลูเอนเซอร์ ทำให้ทุกการลงทุนของคุณกลายเป็นรายได้",
        en: "Sales-focused creator content designed to turn campaign investment into measurable revenue."
      },
      deliverables: [
        { th: "Live selling plan", en: "Live selling plan" },
        { th: "Affiliate creator setup", en: "Affiliate creator setup" }
      ],
      idealFor: [
        { th: "ยอดขาย", en: "Sales" },
        { th: "Commerce campaign", en: "Commerce campaign" }
      ]
    },
    {
      slug: "influencer-events",
      eyebrow: { th: "Our Services", en: "Our Services" },
      title: { th: "Influencer at Events", en: "Influencer at Events" },
      summary: {
        th: "ไม่ว่างานเปิดตัว กิจกรรม หรืออีเวนต์พิเศษ เราคัดเลือกอินฟลูเอนเซอร์ที่ใช่ ถ่ายทอดเรื่องราวสด ๆ สร้างกระแสได้อย่างต่อเนื่อง",
        en: "For launches, activations, and special events, we match creators who can tell the story live and sustain campaign momentum."
      },
      deliverables: [
        { th: "Event creator shortlist", en: "Event creator shortlist" },
        { th: "Live content direction", en: "Live content direction" }
      ],
      idealFor: [
        { th: "Event launch", en: "Event launch" },
        { th: "Live buzz", en: "Live buzz" }
      ]
    },
    {
      slug: "paid-media",
      eyebrow: { th: "Our Services", en: "Our Services" },
      title: { th: "Paid Media", en: "Paid Media" },
      summary: {
        th: "เพิ่มพลังให้แคมเปญด้วยการยิงโฆษณาและบูสต์คอนเทนต์ เข้าถึงกลุ่มเป้าหมายตรงจุด อัปยอดขาย และทำให้ทุกการลงทุนคุ้มค่าที่สุด",
        en: "Amplify campaigns with ads and boosted content to reach the right audience, lift sales, and make every investment work harder."
      },
      deliverables: [
        { th: "Boosting plan", en: "Boosting plan" },
        { th: "Paid media optimization", en: "Paid media optimization" }
      ],
      idealFor: [
        { th: "Reach", en: "Reach" },
        { th: "Conversion", en: "Conversion" }
      ]
    }
  ],
  influencerMatching: {
    eyebrow: { th: "Influencer Matching", en: "Influencer Matching" },
    title: {
      th: "จับคู่ครีเอเตอร์จากความเหมาะสมกับแบรนด์ ไม่ใช่แค่ยอดผู้ติดตาม",
      en: "Creator matching based on brand fit, not follower count alone."
    },
    description: {
      th: "เราดูภาพรวมของ audience, content style, category fit, engagement quality, tone of voice และความพร้อมในการทำงาน เพื่อให้รายชื่อครีเอเตอร์เหมาะกับโจทย์จริงของแคมเปญ",
      en: "We review audience, content style, category fit, engagement quality, tone of voice, and working readiness so creator shortlists match the campaign brief."
    },
    criteria: [
      {
        label: { th: "Audience", en: "Audience" },
        title: {
          th: "กลุ่มผู้ติดตามตรงกับเป้าหมาย",
          en: "Follower profile matches the target"
        },
        description: {
          th: "ประเมินความสอดคล้องของกลุ่มผู้ติดตามกับสินค้า หมวดหมู่ และพื้นที่สื่อสาร",
          en: "Assesses how the creator audience aligns with the product, category, and market."
        }
      },
      {
        label: { th: "Content Fit", en: "Content Fit" },
        title: {
          th: "สไตล์คอนเทนต์เข้ากับแบรนด์",
          en: "Content style fits the brand"
        },
        description: {
          th: "ดูน้ำเสียง ภาพลักษณ์ ความถนัด และรูปแบบคอนเทนต์ที่ครีเอเตอร์ทำได้เป็นธรรมชาติ",
          en: "Reviews tone, image, strengths, and formats the creator can deliver naturally."
        }
      },
      {
        label: { th: "Performance", en: "Performance" },
        title: {
          th: "อ่านคุณภาพ engagement และผลลัพธ์เดิม",
          en: "Reads engagement quality and past performance"
        },
        description: {
          th: "พิจารณาสัญญาณเชิงคุณภาพร่วมกับตัวเลข เพื่อหลีกเลี่ยงการเลือกจาก vanity metrics อย่างเดียว",
          en: "Combines qualitative signals with metrics to avoid choosing from vanity metrics only."
        }
      },
      {
        label: { th: "Operations", en: "Operations" },
        title: {
          th: "พร้อมทำงานตามบรีฟและไทม์ไลน์",
          en: "Ready to work with brief and timeline"
        },
        description: {
          th: "คัดเลือกครีเอเตอร์ที่เหมาะกับรูปแบบงาน ระดับการประสานงาน และกำหนดส่งของแคมเปญ",
          en: "Selects creators who fit the work format, coordination level, and delivery timeline."
        }
      }
    ]
  },
  workflow: [
    "Strategy",
    "Matching",
    "Briefing",
    "Execution",
    "Monitoring",
    "Reporting"
  ],
  packages: {
    title: {
      th: "เลือกแพ็กเกจที่เหมาะกับคุณ",
      en: "Choose the package that fits you"
    },
    description: {
      th: "ไม่มีค่าใช้จ่ายซ่อนเร้น Deliverable ชัดเจน วัดผลได้ทุกบาท",
      en: "No hidden costs, clear deliverables, and measurable value for every baht."
    },
    items: [
      {
        tier: { th: "เริ่มต้น", en: "Starter" },
        name: { th: "Starter", en: "Starter" },
        price: { th: "฿50K/แพ็กเกจ", en: "฿50K/package" },
        description: {
          th: "สำหรับแบรนด์ที่เพิ่งเริ่มต้น",
          en: "For brands getting started with influencer campaigns."
        },
        features: [
          { th: "Proposal", en: "Proposal" },
          { th: "KOL List", en: "KOL List" },
          { th: "Campaign Timeline", en: "Campaign Timeline" },
          {
            th: "Campaign Performance Report",
            en: "Campaign Performance Report"
          }
        ],
        cta: {
          label: { th: "เริ่มต้นใช้งาน", en: "Get started" },
          href: "/contact"
        }
      },
      {
        tier: { th: "พื้นฐาน", en: "Basic" },
        name: { th: "Basic", en: "Basic" },
        price: { th: "฿100K/แพ็กเกจ", en: "฿100K/package" },
        description: {
          th: "สำหรับแบรนด์ที่ต้องการ Content Ideas",
          en: "For brands that need content ideas."
        },
        features: [
          { th: "ทุกอย่างใน Starter", en: "Everything in Starter" },
          {
            th: "KOL Categories Suggestion",
            en: "KOL Categories Suggestion"
          },
          { th: "Content Idea", en: "Content Idea" }
        ],
        cta: {
          label: { th: "เริ่มต้นใช้งาน", en: "Get started" },
          href: "/contact"
        }
      },
      {
        tier: { th: "ยอดนิยม", en: "Popular" },
        name: { th: "Pro", en: "Pro" },
        price: { th: "฿300K/แพ็กเกจ", en: "฿300K/package" },
        description: {
          th: "สำหรับแบรนด์ที่ต้องการ Analytics เชิงลึก",
          en: "For brands that need deeper analytics."
        },
        features: [
          { th: "ทุกอย่างใน Basic", en: "Everything in Basic" },
          { th: "Campaign Summary", en: "Campaign Summary" },
          { th: "Recommendations", en: "Recommendations" },
          { th: "Analysis & Dashboard", en: "Analysis & Dashboard" }
        ],
        cta: {
          label: { th: "รับแผนแคมเปญ", en: "Get campaign plan" },
          href: "/contact"
        },
        highlighted: true
      },
      {
        tier: { th: "Premium", en: "Premium" },
        name: { th: "Premium", en: "Premium" },
        price: { th: "฿500K/แพ็กเกจ", en: "฿500K/package" },
        description: {
          th: "สำหรับแบรนด์ที่ต้องการ Market Intelligence",
          en: "For brands that need market intelligence."
        },
        features: [
          { th: "ทุกอย่างใน Pro", en: "Everything in Pro" },
          { th: "Market Research", en: "Market Research" },
          { th: "Competitive Analysis", en: "Competitive Analysis" },
          { th: "Audience Analysis", en: "Audience Analysis" },
          { th: "Communication Strategy", en: "Communication Strategy" }
        ],
        cta: {
          label: { th: "คุยกับทีม", en: "Talk to the team" },
          href: "/contact"
        }
      }
    ]
  },
  workflowSection: {
    eyebrow: { th: "Workflow", en: "Workflow" },
    title: {
      th: "กระบวนการทำงานที่ช่วยให้แคมเปญครีเอเตอร์ไม่หลุดระหว่างทาง",
      en: "A workflow designed to keep creator campaigns on track."
    },
    description: {
      th: "ตั้งแต่รับโจทย์จนถึงรีพอร์ต ทีม Buddy Review จัดระบบงานให้แบรนด์เห็นภาพชัดและตัดสินใจได้เร็วขึ้น",
      en: "From brief intake to reporting, Buddy Review keeps the campaign structured so brand teams can see progress and make decisions faster."
    },
    steps: [
      {
        step: "01",
        title: { th: "Strategy", en: "Strategy" },
        description: {
          th: "สรุปโจทย์ เป้าหมาย กลุ่มเป้าหมาย และ KPI ของแคมเปญ",
          en: "Clarify the brief, objective, target audience, and campaign KPIs."
        }
      },
      {
        step: "02",
        title: { th: "Matching", en: "Matching" },
        description: {
          th: "คัดเลือกครีเอเตอร์จาก brand fit, audience fit, content fit และความพร้อมในการทำงาน",
          en: "Shortlist creators by brand fit, audience fit, content fit, and operational readiness."
        }
      },
      {
        step: "03",
        title: { th: "Briefing", en: "Briefing" },
        description: {
          th: "จัดทำบรีฟที่ชัดเจนเรื่อง key message, do/don't, timeline และ deliverables",
          en: "Prepare clear briefs covering key message, do/don't, timeline, and deliverables."
        }
      },
      {
        step: "04",
        title: { th: "Execution", en: "Execution" },
        description: {
          th: "ประสานงาน ตรวจงาน และควบคุมการส่งมอบให้ตรงตามแผน",
          en: "Coordinate, review content, and manage delivery against the plan."
        }
      },
      {
        step: "05",
        title: { th: "Monitoring", en: "Monitoring" },
        description: {
          th: "ติดตามการเผยแพร่ เก็บสถานะ และรวบรวมสัญญาณผลลัพธ์ระหว่างแคมเปญ",
          en: "Track publishing, campaign status, and performance signals during the campaign."
        }
      },
      {
        step: "06",
        title: { th: "Reporting", en: "Reporting" },
        description: {
          th: "สรุป performance, insight, learning และข้อเสนอแนะสำหรับแคมเปญถัดไป",
          en: "Summarize performance, insights, learnings, and recommendations for the next campaign."
        }
      }
    ]
  },
  industryCoverage: {
    title: { th: "อุตสาหกรรมที่เรารองรับ", en: "Industry Coverage" },
    description: {
      th: "ทีม Buddy Review รองรับแบรนด์หลายหมวดหมู่ โดยปรับกลยุทธ์ครีเอเตอร์ให้เหมาะกับพฤติกรรมผู้บริโภคและรูปแบบคอนเทนต์ของแต่ละอุตสาหกรรม",
      en: "Buddy Review supports brands across categories, adapting creator strategy to each industry's consumer behavior and content format."
    },
    industries: [
      { th: "Beauty & Personal Care", en: "Beauty & Personal Care" },
      { th: "Food & Beverage", en: "Food & Beverage" },
      { th: "Lifestyle & Home", en: "Lifestyle & Home" },
      { th: "Fashion & Retail", en: "Fashion & Retail" },
      { th: "Travel & Hospitality", en: "Travel & Hospitality" },
      { th: "Technology & Gadgets", en: "Technology & Gadgets" },
      { th: "Finance & Insurance", en: "Finance & Insurance" },
      { th: "Parenting & Family", en: "Parenting & Family" }
    ]
  },
  serviceCta: {
    title: {
      th: "พร้อมวางแผนแคมเปญครีเอเตอร์ให้แบรนด์ของคุณหรือยัง",
      en: "Ready to plan your next creator campaign?"
    },
    description: {
      th: "ส่งโจทย์ เป้าหมาย งบประมาณ หรือช่วงเวลาที่ต้องการ ทีม Buddy Review จะช่วยแนะนำ service mix ที่เหมาะกับแบรนด์ของคุณ",
      en: "Share your brief, goals, budget, or timing, and Buddy Review will recommend the right service mix for your brand."
    },
    primaryCta: {
      label: { th: "เริ่มคุยกับทีม", en: "Start a conversation" },
      href: "/contact"
    },
    secondaryCta: {
      label: { th: "ดูเคสแคมเปญ", en: "View case studies" },
      href: "/case-studies"
    }
  },
  seo: {
    title: {
      th: "บริการ Influencer Marketing",
      en: "Influencer Marketing Services"
    },
    description: {
      th: "บริการ Influencer Marketing ครบวงจร ตั้งแต่กลยุทธ์ จับคู่ครีเอเตอร์ บริหารแคมเปญ และวิเคราะห์ผลลัพธ์",
      en: "Full-service influencer marketing from strategy and creator matching to management and analytics."
    },
    canonicalPath: "/services"
  }
};
