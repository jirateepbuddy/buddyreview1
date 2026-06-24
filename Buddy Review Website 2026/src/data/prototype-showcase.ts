export const prototypeShowcaseFrames = [
  {
    id: "strategy",
    label: { th: "Strategy", en: "Strategy" },
    title: { th: "เริ่มจากโจทย์ธุรกิจ", en: "Start from the business brief" },
    metric: "01",
    description: {
      th: "แปลงเป้าหมายแบรนด์เป็น audience, creator criteria, channel mix และ measurement plan",
      en: "Translate brand goals into audience, creator criteria, channel mix, and measurement plan."
    }
  },
  {
    id: "matching",
    label: { th: "Creator Match", en: "Creator Match" },
    title: { th: "จับคู่ครีเอเตอร์ด้วยข้อมูล", en: "Match creators with data" },
    metric: "92%",
    description: {
      th: "จัดอันดับ creator fit จากหมวดคอนเทนต์ audience overlap, engagement quality และ brand safety",
      en: "Rank creator fit across content category, audience overlap, engagement quality, and brand safety."
    }
  },
  {
    id: "performance",
    label: { th: "Performance", en: "Performance" },
    title: { th: "เห็นผลลัพธ์ระหว่างแคมเปญ", en: "Read performance during the campaign" },
    metric: "Live",
    description: {
      th: "ดู pacing, content response, affiliate signal และ insight ที่ควรปรับในรอบถัดไป",
      en: "Review pacing, content response, affiliate signals, and insight for the next optimization loop."
    }
  }
] as const;
