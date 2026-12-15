// Structured Knowledge Base catalog for /knowledge-base (all 14 guides & 7 category filters).
import { brand } from "./brand";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const kbMeta = {
  title: `Knowledge Base | ${name} Resources`,
  description: `Setup notes and how-tos for running ${name}, written like a week-one operations onboarding guide.`,
};

export const kbHero = {
  eyebrow: "Resources",
  titleBefore: "Knowledge",
  titleAccent: "Base",
  lead: `Setup notes and how-tos for running ${name}, written the way we’d brief a new admin on week one, not like a brochure.`,
  meta: "Reviewed by AptaCall product team · Updated 2026-07-12 · support@aptacall.ai",
  faqPrompt: "Looking for short answers?",
  faqLinkLabel: "Visit FAQ",
  faqHref: `${base}/faq`,
};

export const kbCategories = [
  { key: "all", label: "All", href: `${base}/knowledge-base` },
  { key: "setup", label: "Setup", href: `${base}/knowledge-base?category=setup` },
  { key: "knowledge", label: "Knowledge", href: `${base}/knowledge-base?category=knowledge` },
  { key: "channels", label: "Channels", href: `${base}/knowledge-base?category=channels` },
  { key: "booking", label: "Booking", href: `${base}/knowledge-base?category=booking` },
  { key: "automations", label: "Automations", href: `${base}/knowledge-base?category=automations` },
  { key: "integrations", label: "Integrations", href: `${base}/knowledge-base?category=integrations` },
];

export interface KbArticle {
  slug: string;
  categoryKey: string;
  category: string;
  title: string;
  summary: string;
  href: string;
  steps: string[];
}

export const kbArticles: KbArticle[] = [
  {
    slug: "go-live-checklist",
    categoryKey: "setup",
    category: "Setup",
    title: "Go-live checklist for first bookings",
    summary: "The go-live order we recommend when a new org wants chat live today and phone soon after, without skipping calendar truth or hours.",
    href: `${base}/knowledge-base/go-live-checklist`,
    steps: [
      "Connect Google Calendar or Microsoft 365 for each provider first so busy times sync before traffic arrives.",
      "Crawl your public site (up to your plan page cap) and review indexed FAQs and pricing tables.",
      "Place one test booking via chat and one test call after hours to confirm notifications and calendar writes.",
    ],
  },
  {
    slug: "train-website-and-documents",
    categoryKey: "knowledge",
    category: "Knowledge",
    title: "Train on websites and documents",
    summary: `How website crawl and document uploads feed every ${name} channel, and how to spot stale content before customers hear the wrong answer.`,
    href: `${base}/knowledge-base/train-website-and-documents`,
    steps: [
      "Enter your public root domain (avoid password walls or infinite calendar URLs that consume crawl budget).",
      "Upload PDFs or Word docs in Knowledge → Documents, or share public Drive/OneDrive links.",
      "Re-crawl whenever pricing or cancellation policies change and check retrieved snippets.",
    ],
  },
  {
    slug: "embed-chat-widget",
    categoryKey: "channels",
    category: "Channels",
    title: "Embed the chat widget",
    summary: "Snippet install, mobile checks, CSP traps, and how to tell booking failures apart from chat widget failures before you blame the model.",
    href: `${base}/knowledge-base/embed-chat-widget`,
    steps: [
      "Copy the script tag from AI Agent → Chat and place it right before </body>.",
      "Verify Content-Security-Policy (CSP) script-src and frame-src allow the widget origin.",
      "Test on 390px mobile viewports so the launcher never hides sticky footer controls.",
    ],
  },
  {
    slug: "inbound-voice-agent",
    categoryKey: "channels",
    category: "Channels",
    title: "Set up inbound voice",
    summary: "Set up your included phone number, a short greeting, handoff rules, and the after-hours test call you should not skip.",
    href: `${base}/knowledge-base/inbound-voice-agent`,
    steps: [
      "Configure your included US or Canada business number (or forward your existing line).",
      "Keep the opening greeting under two short sentences so callers know immediately they can speak naturally.",
      "Set urgent transfer keywords and fallback voicemail/email notification recipients.",
    ],
  },
  {
    slug: "whatsapp-and-sms",
    categoryKey: "channels",
    category: "Channels",
    title: "WhatsApp setup without carrier risk",
    summary: "Enable WhatsApp the way your market already messages, stay inside platform rules, and keep quiet hours honest.",
    href: `${base}/knowledge-base/whatsapp-and-sms`,
    steps: [
      "On supported plans, complete the WhatsApp Business onboarding flow in the dashboard.",
      "Start with inbound reply & booking before turning on outbound appointment nudges.",
      "Configure time-zone quiet hours so reminders never fire late at night.",
    ],
  },
  {
    slug: "outbound-sequences",
    categoryKey: "channels",
    category: "Channels",
    title: "Set up outbound sequences",
    summary: "Paid add-on for AI outbound calling campaigns: consented Excel lists, up to 3 steps with waits, working hours and time zone, and Do Not Call checks before every dial.",
    href: `${base}/knowledge-base/outbound-sequences`,
    steps: [
      "Confirm explicit caller consent on your .xlsx upload (checked with timestamp + DNC verification).",
      "Define up to 3 touchpoints (text or AI voice call) with explicit delays and working windows.",
      "Enable STOP / opt-out detection and review transcripts and daily call limits.",
    ],
  },
  {
    slug: "call-me-now-widget",
    categoryKey: "channels",
    category: "Channels",
    title: "Call Me Now callback widget",
    summary: "Where to place the Call Me Now button, what must already work on voice, and how to QA the outbound leg before you launch a campaign.",
    href: `${base}/knowledge-base/call-me-now-widget`,
    steps: [
      "Ensure inbound voice configuration and greetings are live before exposing Call Me Now.",
      "Place the callback form near high-intent decision points (hero CTA, FAQ aside, pricing page).",
      "Run a live test dial to confirm latency and greeting playback.",
    ],
  },
  {
    slug: "connect-calendars",
    categoryKey: "booking",
    category: "Booking",
    title: "Connect Google or Microsoft calendars",
    summary: `OAuth setup, provider mapping, busy-block checks, and the common mistakes that create ghost calendar availability in ${name}.`,
    href: `${base}/knowledge-base/connect-calendars`,
    steps: [
      "Authorize Google Calendar or Outlook / Microsoft 365 under Integrations via OAuth.",
      "Map each external calendar explicitly to a provider profile.",
      "Create a test busy event tomorrow and confirm it disappears from open booking slots.",
    ],
  },
  {
    slug: "public-booking-page",
    categoryKey: "booking",
    category: "Booking",
    title: "Public booking page setup",
    summary: "Find the public org booking URL, what visitors choose, form-field traps, and why you still want chat beside the booking link.",
    href: `${base}/knowledge-base/public-booking-page`,
    steps: [
      "Copy your tokenized org booking URL to use in email signatures and fallback CTAs.",
      "Verify service duration, buffer times, and virtual video link toggles per service.",
      "Keep intake fields lean to avoid form drop-off on mobile.",
    ],
  },
  {
    slug: "multi-location-providers",
    categoryKey: "booking",
    category: "Booking",
    title: "Multi-location and multi-provider setup",
    summary: "How to model offices and people so the agent books the right chair, and how to catch ghost hours before customers book empty slots.",
    href: `${base}/knowledge-base/multi-location-providers`,
    steps: [
      "Define each physical office and virtual location before adding providers.",
      "Attach eligible services and individual working hours per location.",
      "Test location-disambiguation prompts so callers aren't booked into the wrong branch.",
    ],
  },
  {
    slug: "automations-reminders-followups",
    categoryKey: "automations",
    category: "Automations",
    title: "Reminders and follow-ups",
    summary: "What to enable first, quiet hours, copy that doesn’t sound salesy, and how to tell a recipe is too aggressive.",
    href: `${base}/knowledge-base/automations-reminders-followups`,
    steps: [
      "Enable pre-appointment reminders first and monitor Conversations for 48 hours.",
      "Add polite unfinished-chat follow-ups only after verifying quiet-hour schedules.",
      "Audit opt-out rates weekly and trim overly chatty sequences.",
    ],
  },
  {
    slug: "webhooks-and-http-tools",
    categoryKey: "integrations",
    category: "Integrations",
    title: "Webhooks and HTTP tools",
    summary: "Push appointment events out, let the agent call your API mid-conversation, and keep staging away from production writes.",
    href: `${base}/knowledge-base/webhooks-and-http-tools`,
    steps: [
      "Register webhook endpoints for appointment.created / rescheduled / canceled events.",
      "Verify HMAC webhook signatures before writing records into internal systems.",
      "Define HTTP tool schemas with strict parameter validation and test in staging first.",
    ],
  },
  {
    slug: "crm-hubspot-zoho",
    categoryKey: "integrations",
    category: "Integrations",
    title: "Connect HubSpot or Zoho CRM",
    summary: "OAuth with the right admin, deliberate field mapping, and the one test booking that tells you sync actually works.",
    href: `${base}/knowledge-base/crm-hubspot-zoho`,
    steps: [
      "Connect HubSpot or Zoho using a workspace admin account with Contact/Lead scopes.",
      "Note that sync is one-way from AptaCall (Contacts/Appointments in HubSpot, Leads/Events in Zoho).",
      "Run an end-to-end test conversation and confirm record creation in CRM activity logs.",
    ],
  },
  {
    slug: "review-conversations",
    categoryKey: "setup",
    category: "Setup",
    title: "Weekly conversation review",
    summary: "Which inboxes to open, how to translate failure patterns, and how to turn misses into knowledge or routing fixes.",
    href: `${base}/knowledge-base/review-conversations`,
    steps: [
      "Filter Conversations weekly by unbooked calls and escalation transfers.",
      "Spot repeated caller questions missing from your site crawl or uploaded PDFs.",
      "Update source documents first—then test once on chat before closing the loop.",
    ],
  },
];

export const kbClosing = {
  pill: "Week-one operations",
  title: "14+ guides and growing",
  lead: "Need a walkthrough live? Book a demo or start a free trial.",
  button: "Start free trial",
  note: {
    before: "Explore the platform capabilities in ",
    link: "See features",
    after: ".",
  },
};
