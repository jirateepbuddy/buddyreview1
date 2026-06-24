import type { FaqPageContent } from "@/types/content";

export const faqPageContent: FaqPageContent = {
  slug: "faqs",
  hero: {
    eyebrow: {
      th: "คำถามที่พบบ่อย",
      en: "Frequently Asked Questions"
    },
    title: {
      th: "FAQ สำหรับแบรนด์และครีเอเตอร์",
      en: "FAQ for brands and creators"
    },
    description: {
      th: "รวมคำถามสำคัญสำหรับการเริ่มแคมเปญ Influencer Marketing และการสมัครเป็นครีเอเตอร์กับ Buddy Review",
      en: "Key answers for starting influencer marketing campaigns and joining Buddy Review as a creator."
    },
    primaryCta: {
      label: { th: "คุยเรื่องแคมเปญ", en: "Talk to us" },
      href: "/contact"
    },
    secondaryCta: {
      label: { th: "สมัครเป็นครีเอเตอร์", en: "Join as creator" },
      href: "/influencer-network#creator-registration"
    }
  },
  seo: {
    title: {
      th: "FAQs | Buddy Review",
      en: "FAQs | Buddy Review"
    },
    description: {
      th: "คำถามที่พบบ่อยสำหรับแบรนด์ที่สนใจทำ Influencer Marketing และครีเอเตอร์ที่ต้องการร่วมงานกับ Buddy Review",
      en: "Frequently asked questions for brands planning influencer marketing and creators joining Buddy Review."
    },
    canonicalPath: "/faqs"
  },
  tabs: [
    {
      id: "brand",
      label: { th: "Brand FAQ", en: "Brand FAQ" },
      eyebrow: {
        th: "สำหรับแบรนด์และเอเจนซี",
        en: "For brands and agencies"
      },
      title: {
        th: "เริ่มแคมเปญ Influencer Marketing กับ Buddy Review",
        en: "Start an influencer marketing campaign with Buddy Review"
      },
      description: {
        th: "คำตอบสำหรับแบรนด์ที่อยากเข้าใจบริการ รูปแบบแคมเปญ ช่องทาง ราคาเริ่มต้น และการดูผลลัพธ์บนแพลตฟอร์ม",
        en: "Answers for brands that want to understand services, campaign formats, channels, starting packages, and reporting."
      },
      cta: {
        label: { th: "ส่งบรีฟแคมเปญ", en: "Send a campaign brief" },
        href: "/contact"
      },
      items: [
        {
          category: "brand",
          question: {
            th: "อยากเริ่มต้นแคมเปญกับ Buddy Review ต้องทำอย่างไร",
            en: "How can I start a campaign with Buddy Review?"
          },
          answer: {
            th: "สามารถเริ่มต้นแคมเปญหรือขอคำปรึกษาฟรีได้ที่หน้าติดต่อเรา ทีมงานจะช่วยรับบรีฟ วิเคราะห์เป้าหมาย และแนะนำรูปแบบแคมเปญที่เหมาะสมกับแบรนด์",
            en: "You can start by contacting us for a free consultation. Our team will review your brief, campaign goals, and recommend the right campaign structure."
          }
        },
        {
          category: "brand",
          question: {
            th: "Buddy Review พร้อมดูแลอะไรให้แบรนด์บ้าง",
            en: "What can Buddy Review support for brands?"
          },
          answer: {
            th: "เราดูแลตั้งแต่การค้นหาอินฟลูเอนเซอร์ที่เหมาะสมจากข้อมูลเชิงลึก วางแผนการตลาดและกลยุทธ์ ประสานงานการทำงาน ตรวจคุณภาพคอนเทนต์ ให้คำปรึกษาระหว่างแคมเปญ และรายงานผลลัพธ์บนแพลตฟอร์มแบบแม่นยำ",
            en: "We support creator selection using audience insight, marketing strategy, campaign coordination, content quality review, consultation, and accurate platform reporting."
          }
        },
        {
          category: "brand",
          question: {
            th: "Buddy Review สามารถช่วยสร้างผลลัพธ์ด้านใดได้บ้าง",
            en: "Which campaign objectives can Buddy Review support?"
          },
          answer: {
            th: "เราสามารถออกแบบแคมเปญให้สอดคล้องกับเป้าหมาย เช่น Brand Awareness, User Engagement, Lead Generation และ Conversion โดยปรับกลยุทธ์ให้เข้ากับกลุ่มเป้าหมายและ KPI ของแต่ละแบรนด์",
            en: "Campaigns can be designed for brand awareness, user engagement, lead generation, and conversion, with strategy adapted to each brand's audience and KPIs."
          }
        },
        {
          category: "brand",
          question: {
            th: "Influencer มีประเภทใดบ้าง",
            en: "What influencer tiers are available?"
          },
          answer: {
            th: "Buddy Review มีอินฟลูเอนเซอร์ตั้งแต่ Nano Influencer ไปจนถึง Mega Influencer ครอบคลุมหลายไลฟ์สไตล์ พร้อมข้อมูลเชิงลึก เช่น ฐานผู้ติดตาม เพศ อายุ ภาพลักษณ์ พื้นที่ และ Engagement Ratio เพื่อช่วยให้แบรนด์เลือกคนที่ใช่ได้ง่ายขึ้น",
            en: "Buddy Review covers nano to mega influencers across lifestyles, supported by audience, demographic, location, image, and engagement insights."
          }
        },
        {
          category: "brand",
          question: {
            th: "Buddy Review รองรับช่องทางโซเชียลมีเดียใดบ้าง",
            en: "Which social media channels does Buddy Review support?"
          },
          answer: {
            th: "เรารองรับ Instagram, Facebook, Facebook Page, TikTok, X, YouTube, Lemon8, Jeban, Wongnai รวมถึงคอนเทนต์ Live บนแพลตฟอร์มต่าง ๆ",
            en: "We support Instagram, Facebook, Facebook Page, TikTok, X, YouTube, Lemon8, Jeban, Wongnai, and live content across platforms."
          }
        },
        {
          category: "brand",
          question: {
            th: "ราคาเริ่มต้นของแคมเปญอยู่ที่เท่าไหร่",
            en: "What is the starting campaign budget?"
          },
          answer: {
            th: "แพ็กเกจเริ่มต้นอยู่ที่ 50,000 บาท พร้อมการวางแผนจำนวนโพสต์และเป้าหมายการเข้าถึง โดยราคาจริงอาจเปลี่ยนแปลงตามวัตถุประสงค์ จำนวนครีเอเตอร์ ช่องทาง และรูปแบบคอนเทนต์ที่ต้องการ",
            en: "Starting packages begin at 50,000 THB, with final pricing depending on objectives, creator volume, channels, and content format."
          }
        },
        {
          category: "brand",
          question: {
            th: "สามารถดูผลลัพธ์ของแคมเปญได้อย่างไร",
            en: "How can campaign results be reviewed?"
          },
          answer: {
            th: "Buddy Review มี Dashboard สำหรับรายงานผลลัพธ์ ช่วยให้แบรนด์มอนิเตอร์แคมเปญได้แบบเรียลไทม์และแม่นยำผ่าน User Interface ที่เข้าใจง่าย",
            en: "Buddy Review provides a dashboard for accurate campaign reporting and real-time monitoring through an easy-to-use interface."
          }
        }
      ]
    },
    {
      id: "influencer",
      label: { th: "Influencer FAQ", en: "Influencer FAQ" },
      eyebrow: {
        th: "สำหรับครีเอเตอร์",
        en: "For creators"
      },
      title: {
        th: "สมัคร รับงาน และแลก Buddy Points",
        en: "Apply, accept jobs, and redeem Buddy Points"
      },
      description: {
        th: "คำถามสำหรับนักรีวิวและครีเอเตอร์ ตั้งแต่การสมัคร การรับแจ้งเตือนงาน การเชื่อมบัญชีโซเชียล ไปจนถึงการแลกเงิน",
        en: "Questions for reviewers and creators, from registration and job alerts to social account connection and payment redemption."
      },
      cta: {
        label: {
          th: "สมัครผ่านหน้า Influencer",
          en: "Open creator registration"
        },
        href: "/influencer-network#creator-registration"
      },
      items: [
        {
          category: "influencer",
          question: {
            th: "ต้องการรีวิวหรือสมัครเป็นนักรีวิวกับ Buddy Review ต้องทำอย่างไร",
            en: "How can I register as a reviewer with Buddy Review?"
          },
          answer: {
            th: "สามารถสมัครผ่านเว็บไซต์ Buddy Review และดูขั้นตอนการสมัครเพิ่มเติมได้จากช่องทางที่ทีมงานประกาศไว้ หลังสมัครแล้วควรกรอกข้อมูลโปรไฟล์และเชื่อมช่องทางโซเชียลให้ครบเพื่อเพิ่มโอกาสในการจับคู่กับแคมเปญ",
            en: "You can register through the Buddy Review website. Complete your profile and connect social channels to improve campaign matching opportunities."
          }
        },
        {
          category: "influencer",
          question: {
            th: "สมัครแล้วทำอย่างไรต่อ ทำไมยังไม่มีงาน",
            en: "What happens after registration, and why might there be no jobs yet?"
          },
          answer: {
            th: "หลังสมัครแล้ว นักรีวิวควรเพิ่ม Line Notify เพื่อรับการแจ้งเตือนจาก Buddy Review หากไลฟ์สไตล์และโปรไฟล์ตรงกับ Target ของแคมเปญ ระบบจะแจ้งเตือนให้เข้ามาดูงานและกดรับงานเพื่อรอการคัดเลือกจากแบรนด์",
            en: "After registration, creators should add Line Notify. When your lifestyle and profile fit a campaign target, the system will notify you to review and apply for the job."
          }
        },
        {
          category: "influencer",
          question: {
            th: "ตรวจสอบว่าเพิ่ม Line Notify แล้วหรือยังได้อย่างไร",
            en: "How can I check whether Line Notify has been added?"
          },
          answer: {
            th: "เข้าไปที่แอป LINE หน้า Home เลือก Friends จากนั้นเข้า Official account แล้วตรวจสอบว่ามี Line Notify อยู่ในรายการหรือไม่",
            en: "Open LINE, go to Home, select Friends, then Official account, and check whether Line Notify appears in the list."
          }
        },
        {
          category: "influencer",
          question: {
            th: "วิธีแลกเงิน ระยะเวลาแลกแต้ม และจะได้แต้มเมื่อไหร่",
            en: "How do redemption timing and Buddy Points payout work?"
          },
          answer: {
            th: "นักรีวิวสามารถกดแลกแต้มได้ตั้งแต่วันที่ 1-30 ของเดือนปัจจุบัน โดยยอดเงินจะถูกโอนเข้าบัญชีช่วงวันที่ 15-20 ของเดือนถัดไป ต้องเข้าไปที่หน้าแลกเงิน กรอกข้อมูล และอัปโหลดเอกสารตามเงื่อนไข ระบบใช้เวลาตรวจเอกสารประมาณ 1-3 วันทำการ ไม่รวมวันหยุด",
            en: "Creators can redeem points from the 1st to the 30th of the current month. Payment is transferred between the 15th and 20th of the following month after required information and documents are submitted and verified."
          }
        },
        {
          category: "influencer",
          question: {
            th: "เงื่อนไขการแลกเงินมีอะไรบ้าง",
            en: "What are the redemption conditions?"
          },
          answer: {
            th: "ต้องมีขั้นต่ำ 2,000 แต้มขึ้นไป และต้องแลกแต้มทั้งหมดที่มี ไม่สามารถแบ่งแลกได้ อัตราแลกเปลี่ยนคือแต้มทั้งหมดหาร 10 และมีค่าธรรมเนียมโอน 8 บาทต่อการกดแลก 1 ครั้ง หลังส่งคำขอ ระบบจะโอนเงินช่วงวันที่ 15-20 ของเดือนถัดไป โดยเอกสารรับเงินต้องผ่านการตรวจสอบก่อน หากมีข้อสงสัยสามารถติดต่อ LINE: @buddysupport",
            en: "A minimum of 2,000 points is required, and all available points must be redeemed at once. The exchange rate is total points divided by 10, with an 8 THB transfer fee per redemption. Documents must be approved before redemption, and support is available via LINE: @buddysupport."
          }
        },
        {
          category: "influencer",
          question: {
            th: "เพิ่มช่องทาง TikTok, IG หรือ X ด้วยวิธีใส่ Hashtag ได้อย่างไร",
            en: "How can I connect TikTok, Instagram, or X using a hashtag?"
          },
          answer: {
            th: "ที่หน้าเพิ่มช่องทาง ให้เลือกจับคู่บัญชีผ่าน hashtag จากนั้นคัดลอก hashtag ไปใส่ไว้ด้านหน้าสุดของ bio ใน TikTok, Instagram หรือ X แล้วกลับมาที่เว็บไซต์ Buddy Review ใส่ชื่อแอคเคาท์และกดยืนยัน เมื่อเพิ่มช่องทางสำเร็จแล้วสามารถลบ hashtag ออกจาก bio ได้",
            en: "On the add-channel page, choose hashtag matching, copy the hashtag to the beginning of your TikTok, Instagram, or X bio, return to Buddy Review, enter your account name, and confirm. After successful connection, you can remove the hashtag."
          }
        },
        {
          category: "influencer",
          question: {
            th: "ลืม Email ที่ใช้เข้าสู่ระบบ Buddy Review ต้องทำอย่างไร",
            en: "What should I do if I forget the email used for Buddy Review?"
          },
          answer: {
            th: "แจ้งชื่อ นามสกุล หรือชื่อที่เกี่ยวข้องกับแอคเคาท์ Buddy Review ให้แอดมินผ่าน LINE: @buddysupport เพื่อให้ทีมงานช่วยตรวจสอบ",
            en: "Contact the admin via LINE: @buddysupport with your name, surname, or information related to your Buddy Review account for verification."
          }
        }
      ]
    }
  ]
};

export const faqs = faqPageContent.tabs.flatMap((tab) => tab.items);
