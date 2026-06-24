import {
  aboutContent,
  blogPageContent,
  blogPosts,
  caseStudies,
  contactContent,
  faqs,
  homeContent,
  influencerNetworkContent,
  servicesContent
} from "@/data";

export async function getHomeContent() {
  return homeContent;
}

export async function getAboutContent() {
  return aboutContent;
}

export async function getServicesContent() {
  return servicesContent;
}

export async function getCaseStudies() {
  return caseStudies;
}

export async function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug) ?? null;
}

export async function getBlogPosts() {
  return blogPosts.filter((post) => post.status !== "draft");
}

export async function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug && post.status !== "draft") ?? null;
}

export async function getBlogPageContent() {
  return blogPageContent;
}

export async function getInfluencerNetworkContent() {
  return influencerNetworkContent;
}

export async function getContactContent() {
  return contactContent;
}

export async function getFaqs() {
  return faqs;
}
