// Top navigation matching https://aptacall-web-production.up.railway.app/
import { brand } from "./brand";

export type NavSubLink = {
  key: string;
  label: string;
  subtitle?: string;
  href: string;
};

export type NavItem = {
  key: string;
  label: string;
  href: string;
  heading?: string;
  wide?: boolean;
  /** Flatten sub-items as top-level rows in the mobile menu (used by Resources). */
  flattenMobile?: boolean;
  menu?: NavSubLink[];
  topicsHeading?: string;
  topics?: { key: string; label: string; href: string }[];
};

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

// Exact 2-column desktop order from the reference navbar
const businessTypes: { label: string; slug: string }[] = [
  { label: "Clinics & Medical Practices", slug: "clinics" },
  { label: "Veterinary Clinics", slug: "veterinary" },
  { label: "Law Firms", slug: "law-firms" },
  { label: "Dentists", slug: "dentists" },
  { label: "Real Estate Agents", slug: "real-estate-agents" },
  { label: "Home Services", slug: "home-services" },
  { label: "Financial Advisors", slug: "financial-advisors" },
  { label: "Salons & Spas", slug: "salons-spas" },
  { label: "Insurance Agents", slug: "insurance-agents" },
  { label: "Yoga Studios", slug: "yoga-studios" },
  { label: "Fitness Trainers", slug: "fitness-trainers" },
  { label: "Property Management", slug: "property-management" },
];

const businessSlugByLabel = Object.fromEntries(businessTypes.map((b) => [b.label, b.slug]));

// Sequential mobile list order from the reference mobile drawer
export const mobileBusinessTypes = [
  "Clinics & Medical Practices",
  "Veterinary Clinics",
  "Dentists",
  "Home Services",
  "Salons & Spas",
  "Yoga Studios",
  "Fitness Trainers",
  "Law Firms",
  "Real Estate Agents",
  "Financial Advisors",
  "Insurance Agents",
  "Property Management",
].map((label) => ({
  key: businessSlugByLabel[label],
  label,
  href: `${base}/for/${businessSlugByLabel[label]}`,
}));

export const nav = {
  items: [
    { key: "features", label: "Features", href: `${base}/features` },
    {
      key: "solutions",
      label: "Solutions",
      href: "#",
      heading: "Solutions by use case",
      wide: true,
      menu: [
        {
          key: "ai-receptionist",
          label: "AI Receptionist",
          subtitle: "Answers every call, chat and message, 24/7",
          href: `${base}/ai-receptionist`,
        },
        {
          key: "ai-outbound",
          label: "AI Outbound",
          subtitle: "Follow-ups by text and AI call to consented lists",
          href: `${base}/ai-outbound-calling`,
        },
        {
          key: "ai-bookings",
          label: "AI Bookings",
          subtitle: "Books into Google or Microsoft 365 calendars",
          href: `${base}/ai-appointment-booking`,
        },
        {
          key: "ai-dispatch",
          label: "AI Dispatch",
          subtitle: "Checks who is free and sends them the job",
          href: `${base}/ai-dispatch`,
        },
        {
          key: "lead-qualification",
          label: "Lead Qualification",
          subtitle: "Asks your intake questions and passes leads on",
          href: `${base}/ai-lead-qualification`,
        },
        {
          key: "ai-answering",
          label: "AI Answering",
          subtitle: "24/7 phone answering, callbacks and summaries",
          href: `${base}/ai-answering-service`,
        },
        {
          key: "ai-customer-service",
          label: "AI Customer Service",
          subtitle: "Answers questions and updates appointments",
          href: `${base}/ai-customer-service`,
        },
      ],
    },
    {
      key: "business-types",
      label: "Business Types",
      href: "#",
      heading: "Solutions by business type",
      wide: true,
      menu: businessTypes.map(({ label, slug }) => ({
        key: slug,
        label,
        href: `${base}/for/${slug}`,
      })),
    },
    {
      key: "resources",
      label: "Resources",
      href: `${base}/blogs`,
      flattenMobile: true,
      menu: [
        {
          key: "blog",
          label: "Blog",
          subtitle: "Guides, product updates, and industry playbooks",
          href: `${base}/blogs`,
        },
        {
          key: "faq",
          label: "FAQ",
          subtitle: "Quick answers about channels, booking, and plans",
          href: `${base}/faq`,
        },
        {
          key: "knowledge-base",
          label: "Knowledge Base",
          subtitle: `Step-by-step how-tos for using ${brand.name}`,
          href: `${base}/knowledge-base`,
        },
      ],
      topicsHeading: "Blog topics",
      topics: [
        { key: "guides", label: "Guides", href: `${base}/blogs/category/guides` },
        { key: "whatsapp", label: "WhatsApp", href: `${base}/blogs/category/whatsapp` },
        { key: "industry", label: "Industry", href: `${base}/blogs/category/industry` },
        { key: "product", label: "Product", href: `${base}/blogs/category/product` },
        { key: "integrations", label: "Integrations", href: `${base}/blogs/category/integrations` },
      ],
    },
    { key: "pricing", label: "Pricing", href: `${base}/pricing` },
  ] as NavItem[],
  login: { label: "Login", href: "https://app.beta.aptacall.ai/login" },
  demo: {
    label: "Book demo",
    href: "https://aptabook.com/book/YWVmYWU5OGQ1NjE4N2I0MTM5M2JjNDMyNjAzMDQ1ZDA6NzVmMDBmZDA1YzcyNzg4MTQ5MmEzMWUwZWRlZWM0NjY6ODU5NzFk",
    external: true,
  },
  trial: { label: "Start free trial", href: `${base}/pricing` },
};
