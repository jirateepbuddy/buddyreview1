import type { Testimonial } from "@/types/content";

export const testimonials: Testimonial[] = [
  {
    quote: {
      th: "ทีมเข้าใจทั้งมุมแบรนด์และครีเอเตอร์ ทำให้แคมเปญเดินง่ายและวัดผลได้ชัด",
      en: "The team understands both brand and creator perspectives, making campaigns easier to manage and measure."
    },
    name: "Brand Marketing Lead",
    role: { th: "ลูกค้าแบรนด์", en: "Brand client" }
  },
  {
    quote: {
      th: "บรีฟชัดเจน ประสานงานดี และช่วยให้ครีเอเตอร์ทำงานกับแบรนด์ได้อย่างมืออาชีพ",
      en: "Clear briefs and strong coordination help creators work with brands professionally."
    },
    name: "Creator Partner",
    role: { th: "ครีเอเตอร์", en: "Creator" }
  }
];
