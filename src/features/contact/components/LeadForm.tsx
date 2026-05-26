"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { FormFieldShell } from "@/components/forms/FormFieldShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Locale } from "@/config/locales";
import { submitLead } from "@/features/contact/actions/submit-lead";
import {
  leadSchema,
  type LeadInput
} from "@/features/contact/schemas/lead.schema";
import { analyticsEvents } from "@/lib/analytics/events";
import { trackClientEvent } from "@/lib/analytics/track-client";
import type { ContactPageContent } from "@/types/content";

type LeadFormProps = {
  audienceTypes: ContactPageContent["audienceTypes"];
  budgetRanges: ContactPageContent["budgetRanges"];
  consentText: ContactPageContent["consentText"];
  privacyNote: ContactPageContent["privacyNote"];
  timelineOptions: ContactPageContent["timelineOptions"];
  locale: Locale;
};

type SubmitStatus = "idle" | "success" | "error";

const getDefaultValues = (locale: Locale): LeadInput => ({
  audienceType: "brand",
  budgetRange: "",
  campaignGoal: "",
  company: "",
  consentToContact: false,
  contentCategory: "",
  conversionType: "brand_campaign_brief",
  email: "",
  followerRange: "",
  inquiryType: "brand",
  landingPage: "",
  locale,
  message: "",
  name: "",
  phone: "",
  referrer: "",
  socialHandle: "",
  timeline: "",
  utmCampaign: "",
  utmContent: "",
  utmMedium: "",
  utmSource: "",
  utmTerm: ""
});

export function LeadForm({
  audienceTypes,
  budgetRanges,
  consentText,
  privacyNote,
  timelineOptions,
  locale
}: LeadFormProps) {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [isPending, startTransition] = useTransition();
  const [hasTrackedStart, setHasTrackedStart] = useState(false);
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
    setValue,
    watch
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: getDefaultValues(locale)
  });
  const inquiryType = watch("inquiryType");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    setValue("inquiryType", "brand");
    setValue("conversionType", "brand_campaign_brief");
    setValue("audienceType", "brand");
    setValue("landingPage", window.location.href);
    setValue("referrer", document.referrer);
    setValue("utmCampaign", params.get("utm_campaign") ?? "");
    setValue("utmContent", params.get("utm_content") ?? "");
    setValue("utmMedium", params.get("utm_medium") ?? "");
    setValue("utmSource", params.get("utm_source") ?? "");
    setValue("utmTerm", params.get("utm_term") ?? "");
  }, [setValue]);

  const copy = {
    name: locale === "th" ? "ชื่อ" : "Name",
    company: locale === "th" ? "บริษัท / แบรนด์" : "Company / brand",
    email: locale === "th" ? "อีเมล" : "Email",
    phone: locale === "th" ? "เบอร์โทร / LINE" : "Phone / LINE",
    audienceType: locale === "th" ? "ประเภทผู้ติดต่อ" : "Inquiry type",
    campaignGoal: locale === "th" ? "เป้าหมายแคมเปญ" : "Campaign goal",
    budgetRange: locale === "th" ? "งบประมาณโดยประมาณ" : "Estimated budget",
    timeline: locale === "th" ? "ช่วงเวลาที่ต้องการเริ่ม" : "Expected timeline",
    message: locale === "th" ? "รายละเอียด" : "Details",
    submit: locale === "th" ? "ส่งข้อมูล" : "Submit inquiry",
    sending: locale === "th" ? "กำลังส่ง" : "Sending",
    success:
      locale === "th"
        ? "ส่งข้อมูลแล้ว ทีมจะติดต่อกลับตามรายละเอียดที่ให้ไว้"
        : "Inquiry sent. The team will follow up using the details provided.",
    error:
      locale === "th"
        ? "ส่งไม่สำเร็จ กรุณาตรวจสอบข้อมูลแล้วลองอีกครั้ง"
        : "Unable to submit. Please check the details and try again."
  };

  const handleFormStart = () => {
    if (hasTrackedStart) {
      return;
    }

    setHasTrackedStart(true);
    trackClientEvent(analyticsEvents.contactFormStarted, {
      inquiryType,
      locale
    });
  };

  const onSubmit = (input: LeadInput) => {
    setStatus("idle");
    startTransition(async () => {
      const result = await submitLead(input).catch(() => ({ ok: false }));

      if (!result.ok) {
        setStatus("error");
        return;
      }

      trackClientEvent(analyticsEvents.leadSubmitted, {
        audienceType: input.audienceType,
        conversionType: input.conversionType,
        inquiryType: input.inquiryType,
        locale
      });
      setStatus("success");
      reset(getDefaultValues(locale));
    });
  };

  return (
    <form
      className="grid gap-5"
      onFocus={handleFormStart}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <FormFieldShell>
          <label className="text-sm font-semibold" htmlFor="lead-audience-type">
            {copy.audienceType}
          </label>
          <select
            className="border-input text-foreground focus-visible:ring-ring flex h-11 w-full rounded-md border bg-white/10 px-3 py-2 text-sm focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            id="lead-audience-type"
            {...register("audienceType")}
          >
            {audienceTypes.map((type) => (
              <option
                className="bg-brand-midnight text-foreground"
                key={type.value}
                value={type.value}
              >
                {type.label[locale]}
              </option>
            ))}
          </select>
          {errors.audienceType ? (
            <p className="text-primary text-sm">
              {errors.audienceType.message}
            </p>
          ) : null}
        </FormFieldShell>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <FormFieldShell>
          <label className="text-sm font-semibold" htmlFor="lead-name">
            {copy.name}
          </label>
          <Input
            id="lead-name"
            placeholder={locale === "th" ? "ชื่อผู้ติดต่อ" : "Contact name"}
            {...register("name")}
          />
          {errors.name ? (
            <p className="text-primary text-sm">{errors.name.message}</p>
          ) : null}
        </FormFieldShell>
        <FormFieldShell>
          <label className="text-sm font-semibold" htmlFor="lead-email">
            {copy.email}
          </label>
          <Input
            id="lead-email"
            placeholder="name@company.com"
            type="email"
            {...register("email")}
          />
          {errors.email ? (
            <p className="text-primary text-sm">{errors.email.message}</p>
          ) : null}
        </FormFieldShell>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <FormFieldShell>
          <label className="text-sm font-semibold" htmlFor="lead-phone">
            {copy.phone}
          </label>
          <Input
            id="lead-phone"
            placeholder={
              locale === "th"
                ? "เบอร์โทรหรือ LINE ID"
                : "Phone number or LINE ID"
            }
            {...register("phone")}
          />
        </FormFieldShell>
        <FormFieldShell>
          <label className="text-sm font-semibold" htmlFor="lead-company">
            {copy.company}
          </label>
          <Input
            id="lead-company"
            placeholder={
              locale === "th" ? "ชื่อบริษัทหรือแบรนด์" : "Company or brand name"
            }
            {...register("company")}
          />
          {errors.company ? (
            <p className="text-primary text-sm">{errors.company.message}</p>
          ) : null}
        </FormFieldShell>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <FormFieldShell>
          <label className="text-sm font-semibold" htmlFor="lead-campaign-goal">
            {copy.campaignGoal}
          </label>
          <Textarea
            id="lead-campaign-goal"
            placeholder={
              locale === "th"
                ? "เช่น Awareness, Leads, Sales, UGC, Affiliate"
                : "e.g. Awareness, leads, sales, UGC, affiliate"
            }
            {...register("campaignGoal")}
          />
          {errors.campaignGoal ? (
            <p className="text-primary text-sm">
              {errors.campaignGoal.message}
            </p>
          ) : null}
        </FormFieldShell>
        <div className="grid gap-5">
          <FormFieldShell>
            <label
              className="text-sm font-semibold"
              htmlFor="lead-budget-range"
            >
              {copy.budgetRange}
            </label>
            <select
              className="border-input text-foreground focus-visible:ring-ring flex h-11 w-full rounded-md border bg-white/10 px-3 py-2 text-sm focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              id="lead-budget-range"
              {...register("budgetRange")}
            >
              <option className="bg-brand-midnight text-foreground" value="">
                {locale === "th" ? "เลือกงบประมาณ" : "Select budget"}
              </option>
              {budgetRanges.map((range) => (
                <option
                  className="bg-brand-midnight text-foreground"
                  key={range.value}
                  value={range.value}
                >
                  {range.label[locale]}
                </option>
              ))}
            </select>
          </FormFieldShell>
          <FormFieldShell>
            <label className="text-sm font-semibold" htmlFor="lead-timeline">
              {copy.timeline}
            </label>
            <select
              className="border-input text-foreground focus-visible:ring-ring flex h-11 w-full rounded-md border bg-white/10 px-3 py-2 text-sm focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              id="lead-timeline"
              {...register("timeline")}
            >
              <option className="bg-brand-midnight text-foreground" value="">
                {locale === "th" ? "เลือกช่วงเวลา" : "Select timeline"}
              </option>
              {timelineOptions.map((option) => (
                <option
                  className="bg-brand-midnight text-foreground"
                  key={option.value}
                  value={option.value}
                >
                  {option.label[locale]}
                </option>
              ))}
            </select>
          </FormFieldShell>
        </div>
      </div>
      <FormFieldShell>
        <label className="text-sm font-semibold" htmlFor="lead-message">
          {copy.message}
        </label>
        <Textarea
          id="lead-message"
          placeholder={
            locale === "th"
              ? "เล่าเป้าหมายแคมเปญ กลุ่มเป้าหมาย ไทม์ไลน์ หรืองบประมาณคร่าวๆ"
              : "Share campaign goals, target audience, timeline, or rough budget."
          }
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-primary text-sm">{errors.message.message}</p>
        ) : null}
      </FormFieldShell>
      <label className="border-border text-muted-foreground flex items-start gap-3 rounded-lg border bg-white/8 p-4 text-sm leading-6">
        <input
          className="border-border accent-brand-pink mt-1 size-4 rounded"
          type="checkbox"
          {...register("consentToContact")}
        />
        <span>
          {consentText[locale]}
          <span className="text-muted-foreground mt-1 block text-xs">
            {privacyNote[locale]}
          </span>
        </span>
      </label>
      {errors.consentToContact ? (
        <p className="text-primary text-sm">
          {errors.consentToContact.message}
        </p>
      ) : null}
      <input type="hidden" {...register("conversionType")} />
      <input type="hidden" {...register("inquiryType")} />
      <input type="hidden" {...register("locale")} />
      <input type="hidden" {...register("landingPage")} />
      <input type="hidden" {...register("referrer")} />
      <input type="hidden" {...register("utmSource")} />
      <input type="hidden" {...register("utmMedium")} />
      <input type="hidden" {...register("utmCampaign")} />
      <input type="hidden" {...register("utmTerm")} />
      <input type="hidden" {...register("utmContent")} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          className="w-full sm:w-fit"
          disabled={isPending}
          size="lg"
          type="submit"
        >
          {isPending ? <Loader2 className="animate-spin" /> : <Send />}
          {isPending ? copy.sending : copy.submit}
        </Button>
        {status === "success" ? (
          <p className="text-muted-foreground text-sm">{copy.success}</p>
        ) : null}
        {status === "error" ? (
          <p className="text-primary text-sm">{copy.error}</p>
        ) : null}
      </div>
    </form>
  );
}
