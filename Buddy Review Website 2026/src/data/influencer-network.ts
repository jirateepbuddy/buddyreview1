import type { InfluencerNetworkPageContent } from "@/types/content";

export const influencerNetworkContent: InfluencerNetworkPageContent = {
  slug: "influencer-network",
  hero: {
    eyebrow: { th: "Influencer Network", en: "Influencer Network" },
    title: {
      th: "แมทช์งานที่ใช่ ได้งานที่ชอบ",
      en: "Match the right work. Get the work you like."
    },
    description: {
      th: "จบปัญหาความยุ่งยากในการรีวิวแบบเดิม ๆ ด้วยแพลตฟอร์มที่เชื่อมคุณกับแบรนด์ชั้นนำ พร้อมทีมงานที่ช่วยเหลือในทุกขั้นตอน",
      en: "End the old hassle of review work with a platform that connects you with leading brands and supports every step."
    },
    primaryCta: {
      label: { th: "เริ่มต้นใช้งาน", en: "Get started" },
      href: "/influencer-network#creator-registration"
    },
    secondaryCta: {
      label: { th: "สมัครผ่านไลน์", en: "Apply via LINE" },
      href: "/influencer-network#creator-registration"
    }
  },
  overview: {
    title: {
      th: "โอกาสใหม่ เริ่มต้นได้ที่นี่",
      en: "New opportunities start here"
    },
    description: {
      th: "Buddy Review ทำให้การเป็นอินฟลูเอนเซอร์เป็นเรื่องง่ายขึ้น ด้วยระบบที่เชื่อมคุณกับแบรนด์ชั้นนำ พร้อมทีมงานที่ช่วยเหลือในทุกขั้นตอน เพิ่มโอกาสสร้างรายได้จากการรีวิว",
      en: "Buddy Review makes influencer work easier with a system that connects you with leading brands, supports each step, and helps you earn from reviews."
    },
    highlights: [
      {
        label: { th: "Personalized Matching", en: "Personalized Matching" },
        title: {
          th: "ให้คุณได้งานที่ตรงใจกว่าที่เคย",
          en: "Get work that fits you better"
        },
        description: {
          th: "ระบบช่วยคัดกรองงานรีวิวที่ตรงกับความชอบ ไลฟ์สไตล์ และช่องทางของคุณ",
          en: "Our system filters campaign opportunities by your interests, lifestyle, and channels."
        }
      },
      {
        label: { th: "Seamless Workflow", en: "Seamless Workflow" },
        title: {
          th: "รับงานจากแบรนด์ชั้นนำง่ายขึ้น",
          en: "Work with leading brands more easily"
        },
        description: {
          th: "ไม่ต้องแปะพอร์ตซ้ำ ๆ เพียงกดสมัครงานและติดตามขั้นตอนผ่านระบบ",
          en: "No more repeated portfolio submissions. Apply and track work through one system."
        }
      },
      {
        label: { th: "Point to Cash", en: "Point to Cash" },
        title: {
          th: "รับเงินไว ไม่โดนกดเรทราคา",
          en: "Reliable payment without rate pressure"
        },
        description: {
          th: "จ่ายเป็น Buddy Points ที่แลกเป็นเงินสดได้ พร้อมรอบจ่ายที่ชัดเจน",
          en: "Get paid in Buddy Points that can be converted to cash with a clear payout cycle."
        }
      }
    ]
  },
  benefits: [
    {
      label: { th: "Trust", en: "Trust" },
      title: { th: "แบรนด์เชื่อถือได้", en: "Trusted brands" },
      description: {
        th: "ไม่มีแบรนด์เงียบ ไม่มีงานปลอม มีแต่แบรนด์และแคมเปญที่ผ่านระบบของ Buddy Review",
        en: "No silent brands, no fake jobs. Work with opportunities managed through Buddy Review."
      }
    },
    {
      label: { th: "Payment", en: "Payment" },
      title: { th: "จ่ายตรง ไม่มีเบี้ยว", en: "Clear and reliable payouts" },
      description: {
        th: "งานจบ เงินไม่หาย กดเบิกเองได้ตามรอบที่กำหนด",
        en: "When the work is complete, your rewards are tracked and redeemable on schedule."
      }
    },
    {
      label: { th: "Support", en: "Support" },
      title: {
        th: "มืออาชีพที่อยู่เคียงข้างคุณ",
        en: "Professional support beside you"
      },
      description: {
        th: "มีทีมช่วยประสานงาน ตรวจรายละเอียด และทำให้ทุกขั้นตอนง่ายขึ้น",
        en: "A professional team helps coordinate details and make each step easier."
      }
    }
  ],
  categories: [
    {
      name: { th: "Beauty", en: "Beauty" },
      description: {
        th: "คอนเทนต์รีวิว บิวตี้ รูทีน และการทดลองสินค้า",
        en: "Reviews, routines, product trials, and beauty storytelling."
      }
    },
    {
      name: { th: "Lifestyle", en: "Lifestyle" },
      description: {
        th: "ไลฟ์สไตล์ บ้าน แฟชั่น การใช้ชีวิต และคอนเทนต์ประจำวัน",
        en: "Home, fashion, daily life, and everyday creator content."
      }
    },
    {
      name: { th: "Food", en: "Food" },
      description: {
        th: "อาหาร เครื่องดื่ม คาเฟ่ ร้านอาหาร และ product tasting",
        en: "Food, beverage, cafe, restaurant, and tasting content."
      }
    },
    {
      name: { th: "Parenting", en: "Parenting" },
      description: {
        th: "ครอบครัว แม่และเด็ก การเลี้ยงลูก และสินค้าเพื่อบ้าน",
        en: "Family, parenting, kids, and household product content."
      }
    },
    {
      name: { th: "Technology", en: "Technology" },
      description: {
        th: "แกดเจ็ต แอป เทคโนโลยี และคอนเทนต์อธิบายการใช้งาน",
        en: "Gadgets, apps, technology, and practical explainers."
      }
    },
    {
      name: { th: "Finance", en: "Finance" },
      description: {
        th: "การเงิน ประกัน ไลฟ์สไตล์การเงิน และ educational content",
        en: "Finance, insurance, money lifestyle, and educational content."
      }
    },
    {
      name: { th: "Travel", en: "Travel" },
      description: {
        th: "ท่องเที่ยว โรงแรม ประสบการณ์ และ destination content",
        en: "Travel, hotel, experience, and destination content."
      }
    }
  ],
  steps: [
    {
      step: "01",
      title: {
        th: "สมัครเป็นอินฟลูกับเรา",
        en: "Create your influencer account"
      },
      description: {
        th: "สมัครบัญชีอินฟลูเอนเซอร์ง่าย ๆ แค่ 5 นาที พร้อมเชื่อมต่อช่องทางโซเชียลมีเดียให้เรารู้จักคุณมากขึ้น",
        en: "Create your influencer profile in around 5 minutes and connect your social channels."
      }
    },
    {
      step: "02",
      title: { th: "ค้นหางานที่ใช่", en: "Find the right campaigns" },
      description: {
        th: "เลือกดูงานรีวิวจากแบรนด์ดังที่คัดมาให้คุณโดยเฉพาะ เมื่อเจอที่ชอบก็คลิกสมัครได้เลย",
        en: "Browse review jobs from leading brands matched for you and apply when one fits."
      }
    },
    {
      step: "03",
      title: { th: "คอนเฟิร์มและรับบรีฟ", en: "Confirm and receive the brief" },
      description: {
        th: "เมื่อได้รับการคัดเลือก ทีมงานจะติดต่อกลับเพื่อคอนเฟิร์มและส่งรายละเอียดบรีฟ",
        en: "If selected, the team confirms the job and sends the campaign brief."
      }
    },
    {
      step: "04",
      title: { th: "สร้างสรรค์ได้เลย", en: "Create your content" },
      description: {
        th: "สร้างคอนเทนต์ในสไตล์ของคุณ แล้วส่งดราฟต์ให้ทีมตรวจผ่านระบบ",
        en: "Create in your style and submit drafts through the platform for review."
      }
    },
    {
      step: "05",
      title: { th: "รอตรวจดราฟต์", en: "Wait for draft review" },
      description: {
        th: "ทีมงานจะแจ้งกลับหากมีการแก้ไข ถ้าคอนเทนต์พร้อมแล้วก็เตรียมโพสต์ตามกำหนดการ",
        en: "The team will request revisions if needed. Once approved, prepare to post on schedule."
      }
    },
    {
      step: "06",
      title: { th: "ลงโพสต์", en: "Publish" },
      description: {
        th: "โพสต์คอนเทนต์ให้กับผู้ติดตามของคุณตามไทม์ไลน์ที่ตกลง",
        en: "Publish your content to your audience according to the agreed timeline."
      }
    },
    {
      step: "07",
      title: { th: "รับเงินได้เลย", en: "Redeem your rewards" },
      description: {
        th: "รับเป็น Buddy Points และนำพ้อยท์ไปแลกเป็นเงินสดได้ตามเงื่อนไข",
        en: "Receive Buddy Points and convert them to cash under the payout terms."
      }
    }
  ],
  opportunities: {
    title: {
      th: "โอกาสที่ครีเอเตอร์จะได้รับ",
      en: "Opportunities creators can access"
    },
    description: {
      th: "แคมเปญมีหลายรูปแบบตามโจทย์แบรนด์และความเหมาะสมของคอนเทนต์",
      en: "Campaign opportunities vary by brand objective and creator-content fit."
    },
    items: [
      {
        label: { th: "Review", en: "Review" },
        title: { th: "รีวิวได้ครบ", en: "Review across platforms" },
        description: {
          th: "มีโอกาสรับงานรีวิวหลากหลายช่องทาง ครอบคลุมทุกแพลตฟอร์มหลัก",
          en: "Access review opportunities across major social platforms."
        }
      },
      {
        label: { th: "Exclusive", en: "Exclusive" },
        title: { th: "สิทธิพิเศษเฉพาะคุณ", en: "Exclusive opportunities" },
        description: {
          th: "ร่วมกิจกรรมและรับรางวัลสุดเอ็กซ์คลูซีฟจากแคมเปญที่เหมาะกับคุณ",
          en: "Join activities and receive exclusive rewards from campaigns that fit you."
        }
      },
      {
        label: { th: "Match", en: "Match" },
        title: { th: "แมทช์งานที่ใช่", en: "Matched with the right jobs" },
        description: {
          th: "รู้งานใหม่ก่อนใครด้วยระบบคัดกรองที่แมทช์งานตรงใจ",
          en: "Hear about fitting campaigns early through a matching system built around your profile."
        }
      }
    ]
  },
  testimonials: [
    {
      quote: {
        th: "บรีฟชัดและทีมประสานงานดี ทำให้รู้ว่าต้องเล่าอะไรและส่งงานเมื่อไหร่",
        en: "The brief is clear and coordination is smooth, so I know what to say and when to deliver."
      },
      name: "Lifestyle Creator",
      role: { th: "ครีเอเตอร์สายไลฟ์สไตล์", en: "Lifestyle creator" }
    },
    {
      quote: {
        th: "ได้ร่วมงานกับแบรนด์ที่เข้ากับช่องของตัวเอง งานเลยออกมาธรรมชาติกว่า",
        en: "I get matched with brands that fit my channel, so the content feels more natural."
      },
      name: "Beauty Reviewer",
      role: { th: "บิวตี้ครีเอเตอร์", en: "Beauty creator" }
    }
  ],
  registrationCta: {
    title: {
      th: "พร้อมเข้าร่วมเครือข่าย Buddy Review แล้วหรือยัง",
      en: "Ready to join Buddy Review's creator network?"
    },
    description: {
      th: "ส่งข้อมูลของคุณเพื่อให้ทีมพิจารณาความเหมาะสมกับแคมเปญจากแบรนด์ในอนาคต",
      en: "Submit your profile so the team can consider fit for future brand campaigns."
    },
    primaryCta: {
      label: { th: "สมัครเป็นอินฟลูเอนเซอร์", en: "Become an influencer" },
      href: "/influencer-network#creator-registration"
    },
    secondaryCta: {
      label: { th: "ดู Case Studies", en: "View case studies" },
      href: "/case-studies"
    }
  },
  seo: {
    title: {
      th: "สมัครเป็นครีเอเตอร์กับ Buddy Review",
      en: "Join Buddy Review Influencer Network"
    },
    description: {
      th: "สมัครเข้าร่วมเครือข่ายครีเอเตอร์ Buddy Review เพื่อรับโอกาสแคมเปญจากแบรนด์",
      en: "Join the Buddy Review creator network for brand campaign opportunities."
    },
    canonicalPath: "/influencer-network"
  }
};
