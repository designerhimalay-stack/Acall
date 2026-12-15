// Structured verbatim copy and plan comparison matrix for /pricing.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const pricingMeta = {
  title: `Pricing | ${name} AI Receptionist Plans`,
  description: `Current plans and prices for AI voice, chat, email and WhatsApp with calendar booking. Add outbound calling sequences and start your 15-day free trial.`,
};

export const pricingLinks = {
  trial: "https://app.beta.aptacall.ai/signup?plan=6&step=2",
  demo: nav.demo.href,
  features: `${base}/features`,
  outboundAnchor: `${base}/features#outbound`,
};

export const pricingHero = {
  eyebrow: "Pricing",
  titleBefore: "Plans built for",
  titleAccent: "answering every call",
  lead: "Current plans and prices for AI voice, chat, email and WhatsApp with calendar booking. Add outbound calling sequences on plans that offer them. Then start your free trial.",
  trialBtn: "Start 15-day free trial",
  demoBtn: "Book a demo",
  note: "No credit card required to start. Cancel anytime from billing settings.",
  figureCaption: "People-first pricing · Every plan includes one phone number at no extra cost.",
};

export interface PlanTier {
  id: string;
  name: string;
  popular?: boolean;
  monthlyPrice: string;
  yearlyTotal: string;
  yearlyMonthlyEq: string;
  yearlyStruck: string;
  trialLabel: string;
  desc: string;
  conversations: string;
  overage: string;
  channels: { label: string; included: boolean }[];
  features: string[];
  outboundNote: string;
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
}

export const pricingPlans: PlanTier[] = [
  {
    id: "solo",
    name: "Solo",
    monthlyPrice: "$5",
    yearlyTotal: "$51",
    yearlyMonthlyEq: "$4.25/mo × 12",
    yearlyStruck: "$60",
    trialLabel: "Free 15-day trial",
    desc: "Try out the platform with limited features.",
    conversations: "50 conversations / month",
    overage: "Overage $0.75 / conversation",
    channels: [
      { label: "Chat", included: true },
      { label: "Voice", included: true },
      { label: "Email", included: true },
      { label: "WhatsApp", included: false },
    ],
    features: [
      "1 provider",
      "1 location",
      "1 service",
      "Appointment reminders",
      "Custom branding",
    ],
    outboundNote: "Outbound add-on available",
    ctaLabel: "Start free trial",
    ctaHref: "https://app.beta.aptacall.ai/signup?plan=6&step=2",
    external: true,
  },
  {
    id: "silver",
    name: "Silver",
    popular: true,
    monthlyPrice: "$25",
    yearlyTotal: "$255",
    yearlyMonthlyEq: "$21.25/mo × 12",
    yearlyStruck: "$300",
    trialLabel: "Free 15-day trial",
    desc: "Balanced voice, WhatsApp, and custom agent actions.",
    conversations: "5 conversations / month",
    overage: "Overage $0.75 / conversation",
    channels: [
      { label: "Chat", included: true },
      { label: "Voice", included: true },
      { label: "Email", included: true },
      { label: "WhatsApp", included: true },
    ],
    features: [
      "2 providers",
      "1 location",
      "5 services",
      "WhatsApp included",
      "Appointment reminders",
      "Virtual appointments",
      "Tools (Custom actions for Agents)",
    ],
    outboundNote: "Outbound add-on available",
    ctaLabel: "Start free trial",
    ctaHref: "https://app.beta.aptacall.ai/signup?plan=6&step=2",
    external: true,
  },
  {
    id: "starter",
    name: "Starter",
    monthlyPrice: "$49",
    yearlyTotal: "$499.80",
    yearlyMonthlyEq: "$41.65/mo × 12",
    yearlyStruck: "$588",
    trialLabel: "Free 15-day trial",
    desc: "Perfect for small businesses & solo practitioners just getting started.",
    conversations: "400 conversations / month",
    overage: "Overage $0.75 / conversation",
    channels: [
      { label: "Chat", included: true },
      { label: "Voice", included: true },
      { label: "Email", included: true },
      { label: "WhatsApp", included: true },
    ],
    features: [
      "3 providers",
      "1 location",
      "5 services",
      "WhatsApp included",
      "Appointment reminders",
      "Feedback surveys",
      "Virtual appointments",
      "Custom branding",
      "Booking page",
    ],
    outboundNote: "Outbound add-on available",
    ctaLabel: "Start free trial",
    ctaHref: "https://app.beta.aptacall.ai/signup?plan=6&step=2",
    external: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthlyPrice: "Custom",
    yearlyTotal: "Custom",
    yearlyMonthlyEq: "Annual custom terms",
    yearlyStruck: "",
    trialLabel: "Tailored onboarding",
    desc: "Full-scale solution for large organizations.",
    conversations: "Custom conversations / month",
    overage: "Custom volume rates",
    channels: [
      { label: "Chat", included: true },
      { label: "Voice", included: true },
      { label: "Email", included: true },
      { label: "WhatsApp", included: false },
    ],
    features: [
      "Unlimited providers",
      "Unlimited locations",
      "Unlimited services",
      "Appointment reminders",
      "Feedback surveys",
      "Virtual appointments",
      "Tools & connectors",
      "Custom branding",
      "Booking page",
    ],
    outboundNote: "Outbound add-on included",
    ctaLabel: "Contact Us",
    ctaHref: nav.demo.href,
    external: true,
  },
];

export const outboundAddon = {
  eyebrow: "Add-on",
  title: "Outbound sequences",
  subtitle: "Reach leads and past clients automatically. Your AI agent works the list, you get the bookings.",
  steps: [
    { num: "1", title: "AI call", body: "Calls the contact in your working hours and time zone" },
    { num: "2", title: "Follow-up call", body: "Tries again after your delay if there was no answer" },
    { num: "3", title: "Final attempt", body: "Last call after your delay, then the contact leaves the sequence" },
  ],
  waitLabel: "Wait (you set the delay)",
  compliance: [
    "Contact upload with consent",
    "Do Not Call checks before every dial",
  ],
  planRates: [
    { plan: "Solo", limit: "3 active sequences", price: "+$1/mo" },
    { plan: "Silver", limit: "Unlimited active sequences", price: "+$10/mo" },
    { plan: "Starter", limit: "Unlimited active sequences", price: "+$10/mo" },
    { plan: "Enterprise", limit: "Unlimited active sequences", price: "Included" },
  ],
  footnote: "Requires voice. Not available during the free trial.",
  linkLabel: "See how it works",
  linkHref: `${base}/features#outbound`,
};

export const billingNotes = {
  callout: "Annual billing saves 15%. Start with a 15-day free trial; no credit card required.",
  ctaLabel: "Start free trial with Silver",
  ctaHref: "https://app.beta.aptacall.ai/signup?plan=6&step=2",
  bullets: [
    "A conversation counts the same on any channel your plan includes.",
    "One phone number is included in every plan at no extra cost.",
    `HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}).`,
    "Paid plans keep working after the included conversations. Each extra conversation is billed at your plan's overage rate, shown on each plan card. Free trials stop at the trial limit. Voicemail, no-answer, busy and failed outbound calls don't count, and the count resets every month.",
  ],
};

export interface ComparisonGroup {
  group: string;
  rows: { label: string; values: [string, string, string, string] }[];
}

export const comparisonMatrix: ComparisonGroup[] = [
  {
    group: "Pricing",
    rows: [
      { label: "Monthly rate", values: ["$5/month", "$25/month", "$49/month", "Custom"] },
      { label: "Yearly rate (Save 15%)", values: ["$51/year", "$255/year", "$499.80/year", "Custom"] },
    ],
  },
  {
    group: "AI Channels",
    rows: [
      { label: "Chat (widget)", values: ["✓", "✓", "✓", "✓"] },
      { label: "Voice (AI phone)", values: ["✓", "✓", "✓", "✓"] },
      { label: "Email", values: ["✓", "✓", "✓", "✓"] },
      { label: "WhatsApp", values: ["—", "✓", "✓", "—"] },
    ],
  },
  {
    group: "Limits",
    rows: [
      { label: "Providers", values: ["1", "2", "3", "Unlimited"] },
      { label: "Locations", values: ["1", "1", "1", "Unlimited"] },
      { label: "Services", values: ["1", "5", "5", "Unlimited"] },
      { label: "Appointments / month", values: ["30", "50", "100", "Unlimited"] },
      { label: "Conversations / month", values: ["50", "5", "400", "Custom"] },
      { label: "Overage / conversation", values: ["$0.75 / conversation", "$0.75 / conversation", "$0.75 / conversation", "Custom"] },
    ],
  },
  {
    group: "Outbound add-on",
    rows: [
      {
        label: "Outbound AI calling add-on",
        values: [
          "+$1/mo · 3 active sequences",
          "+$10/mo · Unlimited sequences",
          "+$10/mo · Unlimited sequences",
          "Included · Unlimited sequences",
        ],
      },
    ],
  },
  {
    group: "Knowledge",
    rows: [
      { label: "Documents", values: ["1", "10", "10", "Unlimited"] },
      { label: "Websites", values: ["1", "2", "3", "Unlimited"] },
      { label: "Crawl pages", values: ["15", "50", "100", "Unlimited"] },
      { label: "Auto refresh knowledge", values: ["—", "—", "Every 48h", "By org (4–120 h)"] },
    ],
  },
  {
    group: "Features",
    rows: [
      { label: "Virtual appointments", values: ["—", "✓", "✓", "✓"] },
      { label: "Reminders", values: ["✓", "✓", "✓", "✓"] },
      { label: "Appointment feedback", values: ["—", "—", "✓", "✓"] },
      { label: "Follow-ups (unfinished)", values: ["—", "—", "—", "✓"] },
      { label: "Re-engagement campaigns", values: ["—", "—", "—", "✓"] },
      { label: "Custom agent name", values: ["✓", "✓", "✓", "✓"] },
      { label: "Custom branding (logo)", values: ["✓", "—", "✓", "✓"] },
      { label: "Location-based routing", values: ["—", "—", "—", "✓"] },
      { label: "Booking page", values: ["—", "—", "✓", "✓"] },
    ],
  },
  {
    group: "Integrations",
    rows: [
      { label: "Tools (Custom actions for Agents)", values: ["—", "✓", "—", "✓"] },
      { label: "Connectors", values: ["—", "—", "—", "✓"] },
    ],
  },
];

export const pricingFaq = {
  eyebrow: "Pricing FAQ",
  title: "Questions about plans & billing.",
  lead: "Clear rules on free trials, conversation overages, WhatsApp availability, and outbound sequences.",
  help: {
    title: "Need a custom volume quote?",
    body: "Book a quick demo to match your locations and call volume.",
    demoBefore: "Want a walkthrough? ",
    demoLink: "Book a demo",
    demoAfter: " with our team.",
  },
  items: [
    {
      q: "How does the free trial work?",
      a: "Start a free trial with no credit card required. Conversations stop at the trial cap (no overage), and the outbound calling add-on is not available during the trial.",
    },
    {
      q: "What happens if I go over my conversations?",
      a: "On paid plans, each extra conversation is billed at the overage rate shown on that plan card. Trials stop at the conversation cap instead of billing overage.",
    },
    {
      q: "What counts as a conversation?",
      a: "A conversation counts the same on any channel your plan includes. Unanswered, voicemail, busy, and failed outbound calls do not count.",
    },
    {
      q: "What is the outbound calling add-on?",
      a: "A paid add-on for multi-step outbound AI call sequences on plans with voice. It is not available during the free trial; prices and sequence limits are on the plan cards and the outbound card above.",
    },
    {
      q: "Which plans include WhatsApp?",
      a: "WhatsApp is included only on plans that list it. Check the AI Channels section on each plan card above.",
    },
    {
      q: "Can I change or cancel my plan anytime?",
      a: "Yes. Change or cancel from your organization billing settings after you create an account.",
    },
    {
      q: "Do you offer Enterprise or custom plans?",
      a: "Custom and Enterprise options appear on the plan cards above when available. Use Contact us on that card to talk with us.",
    },
  ],
};

export const pricingClosing = {
  pill: "Get started",
  title: "Ready when your callers are",
  lead: "Your callers get answers when your team is busy. Start a free trial when you are ready.",
  button: "Start free trial",
  note: {
    before: "Or ",
    link: "book a demo",
    after: " to walk through plans with our team.",
  },
};
