"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Locale } from "@/config/locales";

type SubmitState = "idle" | "sent";

export function InfluencerRegistrationForm({ locale }: { locale: Locale }) {
  const [state, setState] = useState<SubmitState>("idle");

  const copy = {
    name:
      locale === "th"
        ? "ชื่อครีเอเตอร์ / ชื่อจริง"
        : "Creator name / full name",
    email: locale === "th" ? "อีเมล" : "Email",
    line: locale === "th" ? "LINE ID / เบอร์โทร" : "LINE ID / phone",
    mainChannel: locale === "th" ? "ช่องทางหลัก" : "Main channel",
    handle: locale === "th" ? "ลิงก์หรือ @handle" : "Profile link or @handle",
    category: locale === "th" ? "หมวดคอนเทนต์ที่ถนัด" : "Content category",
    followers:
      locale === "th" ? "จำนวนผู้ติดตามโดยประมาณ" : "Approx. followers",
    platforms:
      locale === "th" ? "แพลตฟอร์มที่รับงานได้" : "Platforms you can work on",
    experience:
      locale === "th" ? "เคยรับงานรีวิวมาก่อนไหม" : "Review experience",
    message:
      locale === "th"
        ? "เล่าเกี่ยวกับคอนเทนต์ของคุณสั้น ๆ"
        : "Tell us about your content",
    submit: locale === "th" ? "ส่งข้อมูลสมัคร" : "Submit profile",
    success:
      locale === "th"
        ? "รับข้อมูลแล้ว ทีมจะติดต่อกลับเมื่อมีแคมเปญที่เหมาะสม"
        : "Profile received. The team will follow up when there is a suitable campaign."
  };

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setState("sent");
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Input aria-label={copy.name} placeholder={copy.name} required />
        <Input
          aria-label={copy.email}
          placeholder={copy.email}
          required
          type="email"
        />
        <Input aria-label={copy.line} placeholder={copy.line} required />
        <Input
          aria-label={copy.mainChannel}
          placeholder={copy.mainChannel}
          required
        />
        <Input aria-label={copy.handle} placeholder={copy.handle} required />
        <Input
          aria-label={copy.category}
          placeholder={copy.category}
          required
        />
        <Input aria-label={copy.followers} placeholder={copy.followers} />
        <Input aria-label={copy.platforms} placeholder={copy.platforms} />
      </div>
      <Input aria-label={copy.experience} placeholder={copy.experience} />
      <Textarea
        aria-label={copy.message}
        placeholder={copy.message}
        required
        rows={5}
      />
      <Button className="w-fit" size="lg" type="submit">
        {copy.submit}
        <Send className="size-4" />
      </Button>
      {state === "sent" ? (
        <p className="border-primary/20 bg-primary/8 text-primary rounded-[1rem] border px-4 py-3 text-sm font-semibold">
          {copy.success}
        </p>
      ) : null}
    </form>
  );
}
