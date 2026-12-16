// Structured Blog & Category index data for /blogs and /blogs/category/[category].
import { brand } from "./brand";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const blogsMeta = {
  title: `Blog | ${name} Resources`,
  description: "Practical guides on AI chat, voice agents, WhatsApp, and online booking for service businesses.",
};

export const blogHeader = {
  eyebrow: "Resources",
  title: `${name} Blog`,
  subtitle: "Practical guides on AI chat, voice agents, WhatsApp, and online booking for service businesses.",
  editorialLead: `Written and reviewed by the ${name} product and operations team for owners and ops leads who run appointment-driven businesses in the US and Canada. We publish practical setup guidance on AI reception, voice agents, WhatsApp, calendars, and booking—based on how customers actually go live, not generic chatbot marketing.`,
  editorialTeamNote: `${name} editorial team. The ${name} editorial team includes product and customer-ops contributors who configure agents, review transcripts, and ship booking workflows. Articles are updated when product behavior changes; check the date on each post.`,
};

export interface BlogCategory {
  slug: string;
  label: string;
  href: string;
  pageTitle: string;
  metaDescription: string;
  description: string;
  emptyText?: string;
}

export const blogCategories: BlogCategory[] = [
  {
    slug: "guides",
    label: "Guides",
    href: `${base}/blogs/category/guides`,
    pageTitle: `Guides articles | ${name}`,
    metaDescription: `Guides articles from ${name} on AI reception, voice agents, and appointment booking for service businesses.`,
    description: "Playbooks for setup, booking, and agent training.",
  },
  {
    slug: "whatsapp",
    label: "WhatsApp",
    href: `${base}/blogs/category/whatsapp`,
    pageTitle: `WhatsApp articles | ${name}`,
    metaDescription: `WhatsApp articles from ${name} on AI reception, voice agents, and appointment booking for service businesses.`,
    description: "Messaging channels that convert conversations.",
    emptyText: "No published posts in this category yet.",
  },
  {
    slug: "industry",
    label: "Industry",
    href: `${base}/blogs/category/industry`,
    pageTitle: `Industry articles | ${name}`,
    metaDescription: `Industry articles from ${name} on AI reception, voice agents, and appointment booking for service businesses.`,
    description: "Ideas for law, real estate, finance, and insurance.",
  },
  {
    slug: "product",
    label: "Product",
    href: `${base}/blogs/category/product`,
    pageTitle: `Product articles | ${name}`,
    metaDescription: `Product articles from ${name} on AI reception, voice agents, and appointment booking for service businesses.`,
    description: "Feature launches and product updates.",
  },
  {
    slug: "integrations",
    label: "Integrations",
    href: `${base}/blogs/category/integrations`,
    pageTitle: `Integrations articles | ${name}`,
    metaDescription: `Integrations articles from ${name} on AI reception, voice agents, and appointment booking for service businesses.`,
    description: "Calendars, CRM, webhooks, and tools.",
  },
];

export interface BlogPost {
  slug: string;
  category: string;
  categorySlug: string;
  featured?: boolean;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  readTime: string;
  href: string;
  takeaways: string[];
  /** Cover from the CMS, used when there is no local photo for the slug. */
  coverUrl?: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "after-hours-ai-phone-booking",
    category: "Guides",
    categorySlug: "guides",
    featured: true,
    title: "What actually happens on an after-hours AI phone booking",
    excerpt: `A concrete walkthrough of how ${name} answers a missed-call scenario, checks real calendar busy times, and writes the appointment back—plus where teams usually trip.`,
    date: "Jul 12, 2026",
    author: "Hemant Madaan",
    readTime: "1 min read",
    href: `${base}/blogs/after-hours-ai-phone-booking`,
    takeaways: [
      "Open times are computed live from weekly schedules plus busy Google/Outlook events.",
      "Clarify provider-specific durations upfront so color blocks or intake evals never double-book.",
      "Send a plain email or SMS confirmation with calendar details right before hangup.",
    ],
  },
  {
    slug: "unfinished-chat-follow-ups",
    category: "Product",
    categorySlug: "product",
    title: "Shipping unfinished-chat follow-ups without sounding desperate",
    excerpt: "How the unfinished conversation automation works, which quiet hours we recommend, and the mistake of enabling every recipe on day one.",
    date: "Jul 9, 2026",
    author: "Hemant Madaan",
    readTime: "1 min read",
    href: `${base}/blogs/unfinished-chat-follow-ups`,
    takeaways: [
      "Enable appointment reminders first before turning on abandoned-chat follow-ups.",
      "Honor time-zone quiet hours strictly so nudges feel helpful rather than spammy.",
      "Review follow-up replies after 72 hours to calibrate tone and frequency.",
    ],
  },
  {
    slug: "law-firm-intake-without-legal-advice",
    category: "Industry",
    categorySlug: "industry",
    title: "Law firm intake: capture the matter without inventing legal advice",
    excerpt: "Prompt and knowledge patterns we see work for after-hours legal intake—conflict questions included, advice excluded.",
    date: "Jul 8, 2026",
    author: "Hemant Madaan",
    readTime: "1 min read",
    href: `${base}/blogs/law-firm-intake-without-legal-advice`,
    takeaways: [
      "Separate matter-type triage and conflict-check fields from legal interpretation.",
      "Include explicit 'we cannot advise over phone/chat' guardrails inside approved docs.",
      "Route urgent custody or arrest calls directly to your on-call attorney rule.",
    ],
  },
  {
    slug: "calendar-sync-ghost-slots",
    category: "Integrations",
    categorySlug: "integrations",
    title: "Calendar sync: the five-minute check that prevents ghost slots",
    excerpt: `Google and Microsoft connections only help if busy times actually land in ${name}. Here’s the smoke test we run on every new org.`,
    date: "Jul 6, 2026",
    author: "Hemant Madaan",
    readTime: "1 min read",
    href: `${base}/blogs/calendar-sync-ghost-slots`,
    takeaways: [
      "Verify each provider has the exact calendar OAuth scope mapped, not just the org default.",
      "Create a dummy 30-minute hold tomorrow and test chat/voice availability right away.",
    ],
  },
  {
    slug: "webhooks-when-crm-isnt-enough",
    category: "Integrations",
    categorySlug: "integrations",
    title: "Webhooks when HubSpot isn’t the system of record",
    excerpt: "Native HubSpot and Zoho connectors cover many teams. For homegrown CRMs, outbound webhooks and HTTP tools are the escape hatch.",
    date: "Jul 5, 2026",
    author: "Hemant Madaan",
    readTime: "1 min read",
    href: `${base}/blogs/webhooks-when-crm-isnt-enough`,
    takeaways: [
      "Use webhooks on booking events for one-way ingestion into bespoke field databases.",
      "Always validate signatures and isolate staging endpoints before production traffic.",
    ],
  },
  {
    slug: "call-me-now-placement",
    category: "Guides",
    categorySlug: "guides",
    title: "Call Me Now belongs near intent, not in every hero",
    excerpt: "Callback widgets convert when visitors are already deciding. Cluttering the first screen with one more CTA usually hurts.",
    date: "Jul 3, 2026",
    author: "Hemant Madaan",
    readTime: "1 min read",
    href: `${base}/blogs/call-me-now-placement`,
    takeaways: [
      "Place high-intent callback forms beside pricing comparisons or FAQ objection drawers.",
      "Confirm inbound voice routing and greetings are battle-tested before launching.",
    ],
  },
  {
    slug: "real-estate-speed-to-lead",
    category: "Industry",
    categorySlug: "industry",
    title: "Real estate speed-to-lead: minutes, not morning callbacks",
    excerpt: `Portal leads cool off fast. How agents use ${name} SMS and voice to book showings while interest is still hot.`,
    date: "Jul 2, 2026",
    author: "Hemant Madaan",
    readTime: "1 min read",
    href: `${base}/blogs/real-estate-speed-to-lead`,
    takeaways: [
      "Respond to 9 PM sign calls and weekend portal leads within seconds.",
      "Ask budget, pre-approval, and timeline before reserving agent calendar time.",
    ],
  },
];

export const topReads = [
  {
    num: "01",
    title: "What actually happens on an after-hours AI phone booking",
    meta: "Guides · 1 min read",
    slug: "after-hours-ai-phone-booking",
  },
  {
    num: "02",
    title: "Shipping unfinished-chat follow-ups without sounding desperate",
    meta: "Product · 1 min read",
    slug: "unfinished-chat-follow-ups",
  },
  {
    num: "03",
    title: "Law firm intake: capture the matter without inventing legal advice",
    meta: "Industry · 1 min read",
    slug: "law-firm-intake-without-legal-advice",
  },
];
