import type { LocalizedString } from "@/types/localized";
import type { SeoFields } from "@/types/seo";

export type CtaLink = {
  label: LocalizedString;
  href: string;
};

export type Metric = {
  value: string;
  label: LocalizedString;
  description?: LocalizedString;
};

export type ContentBlock = {
  title: LocalizedString;
  description: LocalizedString;
};

export type LabeledContentBlock = ContentBlock & {
  label?: LocalizedString;
};

export type PageHero = {
  title: LocalizedString;
  description: LocalizedString;
  eyebrow?: LocalizedString;
  mediaAlt?: LocalizedString;
  primaryCta?: CtaLink;
  secondaryCta?: CtaLink;
};

export type PageContent = {
  slug: string;
  hero: PageHero;
  seo: SeoFields;
};

export type AboutMilestone = ContentBlock & {
  year: string;
};

export type AboutPrinciple = ContentBlock & {
  statement: LocalizedString;
};

export type AboutJourneyItem = ContentBlock & {
  year: string;
  image: string;
};

export type AboutAward = {
  name: string;
  description: LocalizedString;
  image: string;
};

export type AboutCoFounder = {
  name: LocalizedString;
  role: LocalizedString;
  bio: LocalizedString;
  image: string;
};

export type AboutStrength = ContentBlock & {
  proofPoints: LocalizedString[];
};

export type AboutCultureItem = ContentBlock & {
  value: LocalizedString;
};

export type AboutScaleMetric = Metric & {
  context: LocalizedString;
};

export type AboutPageContent = PageContent & {
  companyIntro: {
    eyebrow: LocalizedString;
    title: LocalizedString;
    body: LocalizedString[];
    highlights: LabeledContentBlock[];
  };
  timeline: AboutMilestone[];
  mission: AboutPrinciple;
  vision: AboutPrinciple;
  value: AboutPrinciple;
  strengths: AboutStrength[];
  journey: AboutJourneyItem[];
  awards: AboutAward[];
  coFounders: AboutCoFounder[];
  teamCulture: {
    title: LocalizedString;
    description: LocalizedString;
    items: AboutCultureItem[];
  };
  scaleMetrics: AboutScaleMetric[];
  closingCta: {
    title: LocalizedString;
    description: LocalizedString;
    primaryCta: CtaLink;
    secondaryCta?: CtaLink;
  };
};

export type Service = {
  slug: string;
  title: LocalizedString;
  summary: LocalizedString;
  description?: LocalizedString;
  eyebrow?: LocalizedString;
  outcomes?: LocalizedString[];
  deliverables: LocalizedString[];
  idealFor: LocalizedString[];
  process?: LocalizedString[];
  proofPoints?: LocalizedString[];
};

export type ServiceWorkflowStep = ContentBlock & {
  step: string;
};

export type ServiceIndustryCoverage = ContentBlock & {
  industries: LocalizedString[];
};

export type ServicePackage = {
  tier: LocalizedString;
  name: LocalizedString;
  price: LocalizedString;
  description: LocalizedString;
  features: LocalizedString[];
  cta: CtaLink;
  highlighted?: boolean;
};

export type ServicesPageContent = PageContent & {
  overview: {
    eyebrow: LocalizedString;
    title: LocalizedString;
    description: LocalizedString;
    highlights: LabeledContentBlock[];
  };
  services: Service[];
  influencerMatching: {
    eyebrow: LocalizedString;
    title: LocalizedString;
    description: LocalizedString;
    criteria: LabeledContentBlock[];
  };
  workflow: string[];
  packages: {
    title: LocalizedString;
    description: LocalizedString;
    items: ServicePackage[];
  };
  workflowSection: {
    eyebrow: LocalizedString;
    title: LocalizedString;
    description: LocalizedString;
    steps: ServiceWorkflowStep[];
  };
  industryCoverage: ServiceIndustryCoverage;
  serviceCta: {
    title: LocalizedString;
    description: LocalizedString;
    primaryCta: CtaLink;
    secondaryCta?: CtaLink;
  };
};

export type CaseStudy = {
  slug: string;
  brand: string;
  industry: LocalizedString;
  summary: LocalizedString;
  objective?: LocalizedString;
  challenge?: LocalizedString;
  solution?: LocalizedString;
  execution?: LocalizedString[];
  results?: LocalizedString[];
  metrics: Metric[];
  platforms: string[];
  services?: string[];
  seo: SeoFields;
};

export type CaseStudiesPageContent = PageContent & {
  overview: ContentBlock & {
    highlights: LabeledContentBlock[];
  };
  filters: {
    industries: LocalizedString[];
    platforms: string[];
  };
  listingCta: {
    title: LocalizedString;
    description: LocalizedString;
    primaryCta: CtaLink;
    secondaryCta?: CtaLink;
  };
};

export type InfluencerCategory = {
  name: LocalizedString;
  description: LocalizedString;
};

export type InfluencerNetworkPageContent = PageContent & {
  overview: {
    title: LocalizedString;
    description: LocalizedString;
    highlights: LabeledContentBlock[];
  };
  benefits: LabeledContentBlock[];
  categories: InfluencerCategory[];
  steps: Array<ContentBlock & { step: string }>;
  opportunities: ContentBlock & {
    items: LabeledContentBlock[];
  };
  testimonials: Testimonial[];
  registrationCta: {
    title: LocalizedString;
    description: LocalizedString;
    primaryCta: CtaLink;
    secondaryCta?: CtaLink;
  };
};

export type BlogPost = {
  slug: string;
  status?: "draft" | "published";
  category: LocalizedString;
  categorySlug?: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  dek?: LocalizedString;
  author?: {
    name: string;
    role?: LocalizedString;
  };
  readingTimeMinutes: number;
  publishedAt: string;
  updatedAt?: string;
  coverImage?: {
    src: string;
    alt: LocalizedString;
  };
  tags?: LocalizedString[];
  featured?: boolean;
  audience?: LocalizedString;
  keyTakeaways?: LocalizedString[];
  article?: {
    intro: LocalizedString;
    sections: Array<
      ContentBlock & {
        id: string;
        bullets?: LocalizedString[];
      }
    >;
    conclusion: LocalizedString;
  };
  relatedServiceSlugs?: string[];
  cta?: {
    title: LocalizedString;
    description: LocalizedString;
    primaryCta: CtaLink;
    secondaryCta?: CtaLink;
  };
  seo: SeoFields;
};

export type BlogCategory = {
  slug: string;
  label: LocalizedString;
  description: LocalizedString;
};

export type BlogPageContent = PageContent & {
  intro: ContentBlock;
  categories: BlogCategory[];
  featuredLabel: LocalizedString;
  listingCta: {
    title: LocalizedString;
    description: LocalizedString;
    primaryCta: CtaLink;
    secondaryCta?: CtaLink;
  };
};

export type LegalSection = {
  title: LocalizedString;
  body: readonly LocalizedString[];
};

export type LegalPageContent = PageContent & {
  effectiveDate: LocalizedString;
  reviewNotice: ContentBlock;
  sections: readonly LegalSection[];
};

export type ContactInquiryType = "brand" | "influencer";

export type LeadAudienceType =
  | "brand"
  | "agency"
  | "influencer"
  | "partner"
  | "other";

export type LeadConversionType =
  | "brand_campaign_brief"
  | "influencer_registration"
  | "agency_partnership"
  | "general_contact";

export type ContactFormOption = {
  value: string;
  label: LocalizedString;
  description?: LocalizedString;
};

export type ContactFieldContent = {
  name: string;
  label: LocalizedString;
  placeholder?: LocalizedString;
  helperText?: LocalizedString;
  required?: boolean;
};

export type ContactInquiryPathContent = {
  inquiryType: ContactInquiryType;
  conversionType: LeadConversionType;
  title: LocalizedString;
  description: LocalizedString;
  primaryCtaLabel: LocalizedString;
  fields: readonly ContactFieldContent[];
  successMessage: LocalizedString;
};

export type ContactIntegrationTarget =
  | "crm"
  | "google_sheets"
  | "hubspot"
  | "custom_api";

export type ContactPageContent = {
  slug: string;
  hero: PageHero;
  seo: SeoFields;
  contact: {
    company: string;
    address: string;
    phone: string;
    emails: readonly string[];
  };
  audienceTypes: ReadonlyArray<ContactFormOption & { value: LeadAudienceType }>;
  conversionTypes: ReadonlyArray<
    ContactFormOption & { value: LeadConversionType }
  >;
  inquiryPaths: readonly ContactInquiryPathContent[];
  budgetRanges: readonly ContactFormOption[];
  timelineOptions: readonly ContactFormOption[];
  creatorFollowerRanges: readonly ContactFormOption[];
  consentText: LocalizedString;
  privacyNote: LocalizedString;
  integrationTargets: readonly ContactIntegrationTarget[];
  crmFieldMap: Record<string, string>;
  schema: {
    type: "ContactPage";
    primaryTopic: LocalizedString;
    serviceArea: LocalizedString;
  };
};

export type FaqItem = {
  question: LocalizedString;
  answer: LocalizedString;
  category: "brand" | "influencer" | "general";
};

export type FaqAudience = "brand" | "influencer";

export type FaqTabContent = {
  id: FaqAudience;
  label: LocalizedString;
  eyebrow: LocalizedString;
  title: LocalizedString;
  description: LocalizedString;
  cta: CtaLink;
  items: FaqItem[];
};

export type FaqPageContent = PageContent & {
  tabs: FaqTabContent[];
};

export type Testimonial = {
  quote: LocalizedString;
  name: string;
  role: LocalizedString;
};

export type Partner = {
  name: string;
  category: "client" | "partner" | "award";
};
