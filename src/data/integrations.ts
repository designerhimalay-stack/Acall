// Structured content for /integrations.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const integrationsMeta = {
  title: `${name} Integrations: Calendars, CRMs & More`,
  description: `${name} connects Google Calendar, Outlook, HubSpot, Zoho, Zapier, Jobber, Mindbody, Meet, Gmail and Teams. Set up in under 10 minutes.`,
};

export const integrationsHero = {
  eyebrow: "Calendars · CRMs · tools",
  titleBefore: `${name}`,
  titleAccent: "Integrations",
  lead: `${name} connects with the calendars, CRMs and business tools you already use: Google Calendar, Outlook, HubSpot, Zoho, Zapier, Jobber, Mindbody, Google Meet, Gmail, Microsoft 365 and Microsoft Teams. Bookings made by voice, chat, email or WhatsApp sync to your connected tools, and setup takes under 10 minutes. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}).`,
  primaryCta: { label: "Start your free trial", href: `${base}/pricing` },
  secondaryCta: { label: "Browse integrations", href: `${base}/integrations#integrations-list` },
  demoHref: nav.demo.href,
  heroPills: [
    "Google Calendar",
    "Outlook",
    "HubSpot",
    "Zoho CRM",
    "Zapier",
    "Jobber",
    "Mindbody",
    "Google Meet",
    "Gmail",
    "Microsoft 365",
    "Teams",
  ],
};

export interface IntegrationItem {
  id: string;
  name: string;
  badge: string;
  summary: string;
  guideHref?: string;
  guideLabel?: string;
  howToSteps: string[];
  accentBg: string;
  accentText: string;
  monogram: string;
}

export interface IntegrationCategory {
  id: string;
  eyebrow: string;
  titleBefore: string;
  titleAccent: string;
  subtitle: string;
  items: IntegrationItem[];
}

export const integrationCategories: IntegrationCategory[] = [
  {
    id: "calendars",
    eyebrow: "Calendars",
    titleBefore: "Live availability in,",
    titleAccent: "bookings out",
    subtitle: `Busy blocks stop ${name} offering a taken slot. No double-booking.`,
    items: [
      {
        id: "google-calendar",
        name: "Google Calendar",
        badge: "Setup guide",
        summary: `Bookings sync to Google Calendar; busy events block open slots.`,
        guideHref: `${base}/knowledge-base/connect-calendars`,
        guideLabel: "Setup guide",
        howToSteps: [
          `Open Integrations → Google Calendar in your ${name} dashboard and authorize via OAuth.`,
          "Map each provider calendar explicitly and run a 30-minute dummy busy block test.",
          "Bookings across phone, chat, email, and WhatsApp write directly to Google Calendar.",
        ],
        accentBg: "bg-blue-50 border-blue-200/70",
        accentText: "text-blue-700",
        monogram: "GC",
      },
      {
        id: "outlook",
        name: "Outlook (Microsoft 365 / Exchange)",
        badge: "Setup guide",
        summary: `Bookings sync to Outlook; busy blocks stop ${name} offering that slot.`,
        guideHref: `${base}/knowledge-base/connect-calendars`,
        guideLabel: "Setup guide",
        howToSteps: [
          "Sign in with your Microsoft 365 or Exchange account under Integrations.",
          "Select the shared or provider calendar mailbox that governs live slot availability.",
          "New bookings and reschedules reflect immediately across Outlook calendars.",
        ],
        accentBg: "bg-sky-50 border-sky-200/70",
        accentText: "text-sky-700",
        monogram: "OL",
      },
    ],
  },
  {
    id: "crms",
    eyebrow: "CRMs & field ops",
    titleBefore: "Contacts land where",
    titleAccent: "your team already works",
    subtitle: "New leads and bookings sync on supported plans.",
    items: [
      {
        id: "hubspot",
        name: "HubSpot",
        badge: "Setup guide",
        summary: `New Contacts and Appointments sync one-way from ${name} to HubSpot. Available on supported plans.`,
        guideHref: `${base}/knowledge-base/crm-hubspot-zoho`,
        guideLabel: "Setup guide",
        howToSteps: [
          "Authorize HubSpot using a workspace admin with Contacts and Appointments scopes.",
          "Confirm your one-way mapping for Contact fields and Appointment summaries.",
          `Verify a test lead flows from ${name} into HubSpot activity logs.`,
        ],
        accentBg: "bg-orange-50 border-orange-200/70",
        accentText: "text-orange-700",
        monogram: "HS",
      },
      {
        id: "zoho",
        name: "Zoho CRM",
        badge: "Setup guide",
        summary: `New Leads and Events sync one-way from ${name} to Zoho CRM. Available on supported plans.`,
        guideHref: `${base}/knowledge-base/crm-hubspot-zoho`,
        guideLabel: "Setup guide",
        howToSteps: [
          "Connect Zoho CRM via OAuth from an admin profile on a supported plan.",
          "Map caller details to Leads and scheduled visits to Events (one-way sync).",
          "Run a quick test booking to inspect the Lead and Event entry inside Zoho.",
        ],
        accentBg: "bg-rose-50 border-rose-200/70",
        accentText: "text-rose-700",
        monogram: "ZH",
      },
      {
        id: "jobber",
        name: "Jobber",
        badge: "Field ops",
        summary: "Bookings sync to Jobber for field-service teams.",
        guideHref: `${base}/for/home-services`,
        guideLabel: "Home Services",
        howToSteps: [
          "Link your Jobber account in Integrations on supported service plans.",
          "Collect service address, issue type, and arrival window during the call or chat.",
          "Confirmed jobs appear cleanly for field dispatch in Jobber.",
        ],
        accentBg: "bg-emerald-50 border-emerald-200/70",
        accentText: "text-emerald-700",
        monogram: "JB",
      },
      {
        id: "mindbody",
        name: "Mindbody",
        badge: "Studio ops",
        summary: "1:1 appointments sync to Mindbody.",
        guideHref: `${base}/for/salons-spas`,
        guideLabel: "Studios & Spas",
        howToSteps: [
          "Connect your Mindbody site credentials for 1:1 appointment services.",
          "Verify practitioner services and durations match your booking catalog.",
          "1:1 studio appointments booked by the AI agent sync to Mindbody.",
        ],
        accentBg: "bg-teal-50 border-teal-200/70",
        accentText: "text-teal-700",
        monogram: "MB",
      },
    ],
  },
  {
    id: "meetings",
    eyebrow: "Meetings, email & automation",
    titleBefore: "Join links, inboxes,",
    titleAccent: "and the long tail",
    subtitle: "Virtual meetings, connected email, and Zapier for everything else.",
    items: [
      {
        id: "google-meet",
        name: "Google Meet",
        badge: "Virtual visits",
        summary: "Virtual locations with Google Meet; join links sent automatically.",
        howToSteps: [
          "Mark a service or location as Virtual with Google Meet.",
          "When callers book a remote consult, a unique Meet link attaches to their invite automatically.",
        ],
        accentBg: "bg-emerald-50 border-emerald-200/70",
        accentText: "text-emerald-700",
        monogram: "GM",
      },
      {
        id: "microsoft-teams",
        name: "Microsoft Teams",
        badge: "Virtual visits",
        summary: "Virtual locations with Microsoft Teams; join links sent automatically.",
        howToSteps: [
          "Connect Microsoft 365 and choose Microsoft Teams for virtual locations.",
          "Confirmed callers receive a Teams meeting join link inside their calendar confirmation.",
        ],
        accentBg: "bg-indigo-50 border-indigo-200/70",
        accentText: "text-indigo-700",
        monogram: "MT",
      },
      {
        id: "gmail",
        name: "Gmail",
        badge: "Inbound email",
        summary: `Connect Gmail so ${name} works with your inbound email.`,
        howToSteps: [
          "Authorize Gmail under Channels → Email on supported plans.",
          `Allow ${name} to triage questions, reply from your knowledge base, and book from email threads.`,
        ],
        accentBg: "bg-red-50 border-red-200/70",
        accentText: "text-red-700",
        monogram: "ML",
      },
      {
        id: "microsoft-365",
        name: "Microsoft 365",
        badge: "Inbound email",
        summary: `Connect Microsoft 365 (Outlook) for inbound email.`,
        howToSteps: [
          "Connect Microsoft 365 mailbox permissions in Integrations.",
          "Keep email inquiries answered 24/7 with your live calendar availability.",
        ],
        accentBg: "bg-sky-50 border-sky-200/70",
        accentText: "text-sky-700",
        monogram: "M3",
      },
      {
        id: "excel-lists",
        name: "Excel contact lists (outbound sequences)",
        badge: "Paid add-on",
        summary:
          "Upload a consented Excel contact list to power outbound AI calling sequences (paid add-on on plans with voice; not on trial).",
        guideHref: `${base}/knowledge-base/outbound-sequences`,
        guideLabel: "Sequence guide",
        howToSteps: [
          "Upload a consented .xlsx list with required opt-in verification.",
          "Set working hours, time zone, up to 3 steps, and internal Do Not Call checks.",
        ],
        accentBg: "bg-green-50 border-green-200/70",
        accentText: "text-green-700",
        monogram: "XLS",
      },
      {
        id: "zapier",
        name: "Zapier",
        badge: "Workflows",
        summary: `Connect ${name} to other apps through Zapier.`,
        guideHref: `${base}/knowledge-base/webhooks-and-http-tools`,
        guideLabel: "Automation docs",
        howToSteps: [
          "Select new bookings or lead captures as your Zap trigger.",
          "Route summaries or contacts downstream to Slack, Google Sheets, or your CRM.",
        ],
        accentBg: "bg-amber-50 border-amber-200/70",
        accentText: "text-amber-700",
        monogram: "ZAP",
      },
    ],
  },
];

export const webhooksNote = {
  lead: "Using another system?",
  linkLabel: "Webhooks and HTTP tools cover the rest.",
  href: `${base}/knowledge-base/webhooks-and-http-tools`,
};

export const languagesBlock = {
  eyebrow: "Languages",
  titleBefore: "Languages we",
  titleAccent: "support",
  subtitle: `${name} detects what the caller speaks and stays in that language for the session, including mid-call switches.`,
  badge: "Auto-detects spoken language",
  items: [
    "English",
    "Arabic",
    "Bengali",
    "Chinese",
    "French",
    "German",
    "Hindi",
    "Indonesian",
    "Italian",
    "Japanese",
    "Korean",
    "Portuguese",
    "Russian",
    "Spanish",
    "Turkish",
    "Vietnamese",
  ],
};

export const integrationsFaq = {
  eyebrow: "FAQ",
  title: "Integrations FAQ",
  lead: "Short answers before you connect a calendar or CRM.",
  help: {
    title: "Need a custom system connected?",
    body: "Use Zapier, or webhooks and HTTP tools for internal CRMs and booking APIs.",
    demoBefore: "Inspect technical steps in ",
    demoLink: "Knowledge Base",
    demoAfter: " before going live.",
  },
  items: [
    {
      q: `Which calendars does ${name} connect with?`,
      a: `Google Calendar and Outlook (Microsoft 365 / Exchange). Bookings sync to the connected calendar, and busy blocks stop ${name} offering that slot.`,
    },
    {
      q: `Which CRMs does ${name} connect with?`,
      a: `HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}). Jobber and Mindbody (1:1 appointments) are also supported on supported plans.`,
    },
    {
      q: "How long does setup take?",
      a: "Under 10 minutes for most integrations.",
    },
    {
      q: "What if my tool isn't listed?",
      a: "Use Zapier, or webhooks and HTTP tools to connect other systems.",
    },
    {
      q: `Which languages does ${name} support?`,
      a: `${name} supports 20+ languages in the US and Canada, including English, Spanish, French, German, Hindi, Chinese (Simplified), Japanese, Korean, Portuguese, Arabic, Italian, Turkish, Vietnamese, Bengali, Indonesian, and Russian. The agent detects the caller's language and can switch mid-conversation.`,
    },
  ],
};

export const integrationsClosing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "Ready to connect your stack?",
  lead: "Start free. No credit card required.",
  button: "Start your free trial",
  note: {
    before: "Want to compare tiers first? ",
    link: "See pricing",
    after: " for plan inclusions.",
  },
};

export const integrationsRelated = [
  { label: "See plans & pricing", href: `${base}/pricing` },
  { label: "Calendar sync guide", href: `${base}/knowledge-base/connect-calendars` },
  { label: "HubSpot & Zoho setup", href: `${base}/knowledge-base/crm-hubspot-zoho` },
  { label: "Webhooks & HTTP tools", href: `${base}/knowledge-base/webhooks-and-http-tools` },
];
