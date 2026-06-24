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
    eyebrow: { th: "ภาพรวมบริการ", en: "Service Overview" },
    title: {
      th: "ทีมเดียวที่ดูแลแคมเปญครีเอเตอร์ตั้งแต่โจทย์ธุรกิจถึงรีพอร์ต",
      en: "One team covering creator campaigns from business brief to reporting."
    },
    description: {
      th: "Buddy Review ช่วยแบรนด์วางแผนและบริหารแคมเปญแบบ full-service ตั้งแต่ strategy ถึง insight เพื่อให้วัดผลและต่อยอดได้จริง",
      en: "Buddy Review helps brands plan and manage full-service campaigns from strategy to insight so results can be measured and improved."
    },
    highlights: [
      {
        label: { th: "Thai-first", en: "Thai-first" },
        title: {
          th: "เข้าใจตลาดและภาษาคนไทย",
          en: "Built around Thai audience behavior"
        },
        description: {
          th: "ปรับมุมคอนเทนต์ ภาษา และแพลตฟอร์มให้เข้ากับพฤติกรรมผู้บริโภคไทย",
          en: "Content angles, language, and platforms are shaped around Thai consumer behavior."
        }
      },
      {
        label: { th: "End-to-end", en: "End-to-end" },
        title: {
          th: "ลดภาระทีมแบรนด์",
          en: "Less operational load for brand teams"
        },
        description: {
          th: "จัดการบรีฟ ไทม์ไลน์ การประสานงาน ตรวจงาน และรีพอร์ตในระบบเดียว",
          en: "Briefs, timelines, coordination, reviews, and reporting are managed in one workflow."
        }
      },
      {
        label: { th: "Data-ready", en: "Data-ready" },
        title: {
          th: "วัดผลและเรียนรู้ต่อได้",
          en: "Measured for the next decision"
        },
        description: {
          th: "สรุปผลลัพธ์เป็น Insight ที่ทีมการตลาดนำไปวางแผนแคมเปญถัดไปได้",
          en: "Campaign results are turned into insights marketing teams can use for future planning."
        }
      }
    ]
  },
  services: [
    {
      slug: "influencer-marketing",
      eyebrow: { th: "บริการหลัก", en: "Core Service" },
      title: { th: "Influencer Marketing", en: "Influencer Marketing" },
      summary: {
        th: "วางแผนและบริหารแคมเปญร่วมกับ Influencer ทุกระดับ",
        en: "Plan and manage campaigns with influencers at every level."
      },
      description: {
        th: "วางโครงสร้างแคมเปญตั้งแต่เป้าหมาย กลุ่มครีเอเตอร์ รูปแบบคอนเทนต์ ไปจนถึงการเผยแพร่ เพื่อให้คอนเทนต์ดูเป็นธรรมชาติและตอบโจทย์ธุรกิจ",
        en: "Campaigns are structured from goals, creator mix, content format, and publishing plan so creator content feels natural while serving business needs."
      },
      outcomes: [
        {
          th: "เพิ่มการรับรู้และความน่าเชื่อถือของแบรนด์",
          en: "Grow brand awareness and credibility"
        },
        {
          th: "สร้างคอนเทนต์ที่เหมาะกับแพลตฟอร์ม",
          en: "Create platform-fit creator content"
        },
        {
          th: "ต่อยอดเป็น UGC หรือ paid media ได้ง่ายขึ้น",
          en: "Make content easier to extend into UGC or paid media"
        }
      ],
      deliverables: [
        { th: "Creator shortlist", en: "Creator shortlist" },
        { th: "Campaign brief", en: "Campaign brief" },
        { th: "Content direction", en: "Content direction" },
        { th: "Performance report", en: "Performance report" }
      ],
      idealFor: [
        { th: "Brand awareness", en: "Brand awareness" },
        { th: "Product launch", en: "Product launch" },
        { th: "Trust-building campaigns", en: "Trust-building campaigns" }
      ],
      process: [
        { th: "รับโจทย์และกำหนด objective", en: "Clarify brief and objective" },
        {
          th: "ออกแบบ creator mix และ content angle",
          en: "Shape creator mix and content angle"
        },
        {
          th: "ดูแลการผลิต เผยแพร่ และวัดผล",
          en: "Manage production, publishing, and measurement"
        }
      ],
      proofPoints: [
        {
          th: "เลือกครีเอเตอร์จากความเหมาะสม ไม่ใช่จำนวนผู้ติดตามอย่างเดียว",
          en: "Creator selection is based on fit, not follower count alone"
        },
        {
          th: "รองรับทั้งแคมเปญสั้นและ always-on creator programs",
          en: "Supports both launch campaigns and always-on creator programs"
        }
      ]
    },
    {
      slug: "strategic-planning",
      eyebrow: { th: "กลยุทธ์", en: "Strategy" },
      title: { th: "Strategic Planning", en: "Strategic Planning" },
      summary: {
        th: "วิเคราะห์กลุ่มเป้าหมายและวาง communication strategy",
        en: "Analyze target audiences and shape communication strategy."
      },
      description: {
        th: "ช่วยทีมแบรนด์แปลงโจทย์การตลาดให้เป็นแผนครีเอเตอร์ที่ชัดเจน ทั้ง audience, key message, channel role, content format และ KPI ที่วัดได้จริง",
        en: "Turns marketing goals into a clear creator plan across audience, key message, channel role, content format, and measurable KPIs."
      },
      outcomes: [
        {
          th: "เห็นบทบาทของแต่ละแพลตฟอร์มก่อนเริ่มงาน",
          en: "Clarify each platform role before execution"
        },
        {
          th: "ลดการแก้งานจากบรีฟที่ไม่ชัด",
          en: "Reduce rework from unclear briefs"
        },
        {
          th: "กำหนดตัวชี้วัดที่อ่านผลได้หลังจบแคมเปญ",
          en: "Set metrics that can be reviewed after the campaign"
        }
      ],
      deliverables: [
        { th: "Campaign direction", en: "Campaign direction" },
        { th: "Platform strategy", en: "Platform strategy" },
        {
          th: "Audience and message framework",
          en: "Audience and message framework"
        },
        { th: "Measurement plan", en: "Measurement plan" }
      ],
      idealFor: [
        { th: "Marketing managers", en: "Marketing managers" },
        { th: "Brand teams", en: "Brand teams" },
        { th: "New campaign planning", en: "New campaign planning" }
      ],
      process: [
        {
          th: "วิเคราะห์โจทย์ เป้าหมาย และกลุ่มเป้าหมาย",
          en: "Analyze brief, goals, and target audience"
        },
        {
          th: "กำหนด message และ platform role",
          en: "Define message and platform role"
        },
        {
          th: "จัดทำแผนวัดผลและแนวทางบรีฟ",
          en: "Prepare measurement plan and briefing direction"
        }
      ],
      proofPoints: [
        {
          th: "เหมาะกับแบรนด์ที่ต้องการเริ่มจากแผนก่อนเลือกครีเอเตอร์",
          en: "Useful for brands that need strategy before creator selection"
        },
        {
          th: "รองรับการทำงานร่วมกับทีม marketing, PR และ e-commerce",
          en: "Supports marketing, PR, and e-commerce team alignment"
        }
      ]
    },
    {
      slug: "campaign-management",
      eyebrow: { th: "บริหารแคมเปญ", en: "Campaign Operations" },
      title: { th: "Campaign Management", en: "Campaign Management" },
      summary: {
        th: "ดูแล execution ตั้งแต่ briefing ถึง reporting",
        en: "Handle execution from briefing through reporting."
      },
      description: {
        th: "ดูแลรายละเอียดหลังบ้านของแคมเปญให้เดินตามแผน ตั้งแต่การส่งบรีฟ รับงาน ตรวจความถูกต้อง ประสาน feedback และติดตามวันเผยแพร่",
        en: "Handles campaign operations from briefing, content submission, review, feedback coordination, and publishing timeline tracking."
      },
      outcomes: [
        {
          th: "ลดงานประสานงานซ้ำซ้อนของทีมแบรนด์",
          en: "Reduce repetitive coordination for brand teams"
        },
        {
          th: "ควบคุมคุณภาพและกำหนดส่งได้ชัดขึ้น",
          en: "Improve quality control and delivery clarity"
        },
        {
          th: "เก็บสถานะแคมเปญให้ตามงานง่าย",
          en: "Make campaign status easier to track"
        }
      ],
      deliverables: [
        { th: "Briefing system", en: "Briefing system" },
        { th: "Content review", en: "Content review" },
        { th: "Creator coordination", en: "Creator coordination" },
        { th: "Publishing coordination", en: "Publishing coordination" }
      ],
      idealFor: [
        { th: "Campaign execution", en: "Campaign execution" },
        { th: "Multi-creator programs", en: "Multi-creator programs" },
        {
          th: "Brands with lean marketing teams",
          en: "Brands with lean marketing teams"
        }
      ],
      process: [
        { th: "จัดระบบบรีฟและไทม์ไลน์", en: "Set brief and timeline system" },
        {
          th: "ประสานครีเอเตอร์และตรวจงาน",
          en: "Coordinate creators and review content"
        },
        {
          th: "ติดตามการเผยแพร่และรวบรวมผล",
          en: "Track publishing and collect results"
        }
      ],
      proofPoints: [
        {
          th: "เหมาะกับแคมเปญที่มีครีเอเตอร์หลายคนหรือหลายแพลตฟอร์ม",
          en: "Built for campaigns with many creators or multiple platforms"
        },
        {
          th: "ช่วยให้ทีมแบรนด์เห็นสถานะงานโดยไม่ต้องตามทีละคน",
          en: "Helps brand teams see campaign status without chasing every creator"
        }
      ]
    },
    {
      slug: "data-analytics",
      eyebrow: { th: "ข้อมูลและรีพอร์ต", en: "Data & Reporting" },
      title: { th: "Data & Analytics", en: "Data & Analytics" },
      summary: {
        th: "ติดตาม performance และสรุปผลเชิงลึก",
        en: "Track performance and summarize deep insights."
      },
      description: {
        th: "รวบรวมผลลัพธ์ของคอนเทนต์และครีเอเตอร์ อ่านตัวเลขร่วมกับบริบทของแคมเปญ แล้วสรุปเป็นคำแนะนำที่นำไปปรับกลยุทธ์ต่อได้",
        en: "Collects creator and content results, reads them with campaign context, and summarizes insights that guide future strategy."
      },
      outcomes: [
        {
          th: "เห็นครีเอเตอร์และรูปแบบคอนเทนต์ที่ทำงานได้ดี",
          en: "Identify creators and content formats that perform well"
        },
        {
          th: "เข้าใจ performance ตาม objective ของแคมเปญ",
          en: "Read performance against campaign objectives"
        },
        {
          th: "สร้างฐานข้อมูลเพื่อวางแผนรอบถัดไป",
          en: "Build a learning base for the next campaign"
        }
      ],
      deliverables: [
        { th: "Performance dashboard", en: "Performance dashboard" },
        { th: "Campaign report", en: "Campaign report" },
        {
          th: "Creator performance summary",
          en: "Creator performance summary"
        },
        { th: "Insight summary", en: "Insight summary" }
      ],
      idealFor: [
        { th: "Performance review", en: "Performance review" },
        { th: "Always-on programs", en: "Always-on programs" },
        { th: "Optimization planning", en: "Optimization planning" }
      ],
      process: [
        {
          th: "กำหนด KPI และข้อมูลที่ต้องเก็บ",
          en: "Set KPIs and data requirements"
        },
        {
          th: "รวบรวมผลจากครีเอเตอร์และแพลตฟอร์ม",
          en: "Collect creator and platform results"
        },
        {
          th: "สรุป Insight และ next action",
          en: "Summarize insights and next actions"
        }
      ],
      proofPoints: [
        {
          th: "รีพอร์ตอ่านง่ายสำหรับทีมการตลาดและผู้บริหาร",
          en: "Reports are readable for marketing teams and decision makers"
        },
        {
          th: "ช่วยเปรียบเทียบ performance ระหว่าง creator, format และ platform",
          en: "Supports performance comparison by creator, format, and platform"
        }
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
