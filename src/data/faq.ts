// Structured verbatim data for /faq (all 6 categories & 27 questions).
import { brand } from "./brand";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const faqPageMeta = {
  title: `AI Receptionist FAQ | ${name}`,
  description: `Practical answers from how ${name} is set up in the wild: channels, calendars, automations, and compliance questions.`,
};

export const faqHero = {
  eyebrow: "Resources",
  titleBefore: "Frequently asked",
  titleAccent: "questions",
  lead: `Practical answers from how ${name} is set up in the wild: channels, calendars, automations, and the compliance questions counsel actually asks.`,
  meta: "Reviewed by AptaCall product team · Updated 2026-07-12 · support@aptacall.ai",
  kbPrompt: "Prefer how-to articles?",
  kbLinkLabel: "Open Knowledge Base",
  kbHref: `${base}/knowledge-base`,
};

export interface FaqCategory {
  id: string;
  label: string;
  subtitle: string;
  items: { q: string; a: string }[];
}

export const faqCategories: FaqCategory[] = [
  {
    id: "getting-started",
    label: "Getting started",
    subtitle: "What it takes to stand up an agent that actually books.",
    items: [
      {
        q: "How long does setup take in practice?",
        a: "Most businesses are live in under 10 minutes if the website is clean and providers already know their hours.",
      },
      {
        q: "Do you offer a free trial, and is a card required?",
        a: "Yes. Every plan starts with a free trial, and no credit card is required. You can create an account, train the agent on your website and documents, and test chat and booking before you pay. During the trial, conversations stop at the trial limit, and outbound sequences unlock on a paid plan. After the trial, billing is month-to-month, with optional annual billing. Current plan limits are listed on the pricing page.",
      },
      {
        q: `What kinds of businesses get value from ${name}?`,
        a: "We built it for appointment-driven teams: law firms doing intake, real estate agents chasing portal leads, advisors booking discovery calls, insurance agencies handling quote requests, clinics, and similar multi-provider shops. If your pain is missed calls, slow WhatsApp replies, or calendar ping-pong, you’re in the sweet spot. Pure e-commerce checkout flows aren’t the focus.",
      },
      {
        q: "Which regions and languages work today?",
        a: "Production customers run in the United States and Canada. Voice and chat support 20+ languages (English, Spanish, French, German, Hindi, Chinese, Japanese, Korean, Portuguese, Arabic, Italian, Turkish, Vietnamese, Bengali, Indonesian, Russian, and more). The agent follows the caller’s spoken or requested language for the session. One phone number is included in every plan at no extra cost. WhatsApp still depends on your plan and what your market allows.",
      },
    ],
  },
  {
    id: "channels",
    label: "Channels & agents",
    subtitle: "Chat, phone, WhatsApp, email, and Call Me Now.",
    items: [
      {
        q: "How is the chat agent different from the voice agent?",
        a: "Chat is the website widget: typed conversations, quick links, easy to embed. Voice answers a business phone number with speech, the same knowledge base, and the same booking tools. Most teams run both: chat for the site, voice for the published phone line. They share documents and calendars, so you don’t train two products.",
      },
      {
        q: "Can we use WhatsApp chat and voice notes?",
        a: "On plans that include WhatsApp (shown on the pricing page), you connect a WhatsApp Business account through the dashboard wizard. Text works first. Where voice notes or WhatsApp calling are enabled for your market, the agent can transcribe audio, reply, and still offer open calendar slots. WhatsApp template and quality rules still apply. Spammy blasts will get you throttled, not us.",
      },
      {
        q: `Can ${name} make outbound calls for campaigns?`,
        a: `Yes, with the outbound sequences add-on on plans that include voice (not during the free trial). Upload an Excel list of contacts who agreed to be called, set up to 3 steps with waits, choose working days, hours and time zone, and ${name} checks Do Not Call at upload and before every dial. Live add-on prices and max active sequences are on the pricing page.`,
      },
      {
        q: `Does ${name} handle email inboxes?`,
        a: "AI Mails can watch a connected Google or Microsoft 365 mailbox (plan-dependent), pull threads, and draft or send replies using your trained content. It isn’t a full email-marketing tool. Think front-door enquiry mail, not newsletters. Polling frequency and mailbox permissions live under AI Mails settings.",
      },
      {
        q: "What does Call Me Now do on the website?",
        a: "It’s a small callback widget. A visitor types a number; we place an outbound call and connect them to your voice agent. Useful on pricing or contact pages when someone won’t fill a form but will take a call. You need voice configured first. Otherwise the button has nowhere useful to send the call.",
      },
      {
        q: "What if the agent is stuck or the caller wants a person?",
        a: "Prompts tell the agent not to invent policies. When confidence is low it should capture contact details, offer a callback, or transfer based on your handoff rules. Voice transfers and dashboard transcripts keep context for the human who picks up. Review Call history and Text chats weekly for the first month; that’s where bad knowledge shows up.",
      },
    ],
  },
  {
    id: "knowledge",
    label: "Knowledge & training",
    subtitle: "How answers get grounded in your real content.",
    items: [
      {
        q: "How deep does website training go?",
        a: "From one starting URL we crawl up to your plan's page cap (shown on the pricing page) and index the text for retrieval. Password walls, infinite calendars, and thin landing pages waste crawl budget. Point us at the public site customers already use. After the first crawl, skim the indexed pages; outdated fee tables on the site become outdated answers in the agent.",
      },
      {
        q: "Can we upload files or pull from Drive / Dropbox / OneDrive?",
        a: "Yes. Upload PDFs or Word docs in Knowledge → Documents. For cloud files, paste a share link that allows anonymous download; we fetch, extract text, and store it like an upload. If Microsoft or Google still shows a login wall, the import fails. Fix sharing to “anyone with the link” or download and upload manually.",
      },
      {
        q: "We changed services. What should we update?",
        a: "Update the source of truth (website or document), re-run training, and double-check provider ↔ service mappings plus weekly hours. Agent tone settings won’t fix a wrong price buried in an old PDF. After big catalog changes, place one test booking on chat and one on the public booking link before you announce anything externally.",
      },
    ],
  },
  {
    id: "booking",
    label: "Booking & calendars",
    subtitle: "Availability, appointments, and self-serve links.",
    items: [
      {
        q: "Which calendars sync today?",
        a: "Google Calendar and Microsoft 365 / Outlook. Connect under Integrations, map the calendar to the right provider, and confirm busy events appear before you advertise after-hours booking. Google Meet and Microsoft Teams links can attach to virtual appointments when those integrations are enabled.",
      },
      {
        q: "How do you stop double-booking?",
        a: `Open slots come from one engine: weekly schedules, ${name} appointments, unavailable blocks, and busy times synced from connected calendars. Chat, voice, WhatsApp, and the public booking page all read that same set. If someone still double-books, it’s usually a provider without a connected calendar or hours that don’t match how the team actually works.`,
      },
      {
        q: "Is there a customer-facing booking page?",
        a: "Yes. Each org gets a stable booking URL (tokenized) you can put on the site or in email signatures. Visitors pick location, provider, and time without chatting. Keep it, even if you love the AI, because some people refuse widgets and just want a calendar.",
      },
      {
        q: "We have several offices and providers. Supported?",
        a: "Yes. Model locations (including virtual), attach providers, map services, and set hours per provider or location. The agent asks where the customer wants to be seen when that choice matters. Messy org charts are fine; messy hours are not. Clean those first.",
      },
      {
        q: "Can customers reschedule or cancel with the AI?",
        a: `When the channel is live, yes. The agent can move or cancel appointments and write the change back to ${name} and connected calendars. Exact policies (cutoffs, fees) should live in your knowledge docs so the agent doesn’t promise same-day cancellations your front desk won’t honor.`,
      },
      {
        q: "Can booked visits include video meeting links?",
        a: "For virtual services, enable Google Meet or Microsoft Teams meeting generation in settings. Links show up on the appointment once the meeting integration is authorized. Purely in-person services shouldn’t request a Meet link. Map service types carefully.",
      },
    ],
  },
  {
    id: "automations-integrations",
    label: "Automations & integrations",
    subtitle: "Follow-ups, CRM, webhooks, and embed.",
    items: [
      {
        q: "Which follow-up automations can we turn on?",
        a: "Reminders before a visit. A nudge when someone chats or calls and never books. A quieter ping for leads that went silent. A short note after the appointment. Channels depend on the plan (email, WhatsApp). Turn reminders on first and watch Conversations for a few days; flipping every recipe overnight is how people mute you.",
      },
      {
        q: `Can ${name} talk to HubSpot, Zoho, or our own CRM?`,
        a: `HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}). HubSpot gets Contacts and Appointments, and Zoho gets Leads and Events. Both connect with OAuth. Homegrown CRMs usually take outbound webhooks on appointment events, or an HTTP tool the agent can call for quotes or ticket status. Check signatures on your server. Staging first.`,
      },
      {
        q: "How do we put chat on the website?",
        a: "Open AI Agent → Chat, copy the snippet, paste it before </body> (or load it from your tag manager). No rebuild needed for the normal widget. Missing bubble? Look at CSP and ad blockers before you rewrite the greeting.",
      },
    ],
  },
  {
    id: "security-billing",
    label: "Security, privacy & billing",
    subtitle: "How we talk about compliance and plans without overselling.",
    items: [
      {
        q: "Where do conversations and bookings live?",
        a: `Inside your ${name} organization, so staff can review transcripts and appointments in the dashboard. Transport uses TLS; sensitive fields are protected with our application encryption practices. Read the Privacy Policy for processing details, and ask us about region / residency options if you have contractual constraints.`,
      },
      {
        q: "Will the AI give legal, medical, or financial advice?",
        a: "No, and you should train it not to try. The agent explains your services, hours, and booking rules from content you supply. Regulated advice stays with licensed humans. Law-firm customers usually add conflict and “we can’t advise” language in knowledge docs; do the equivalent for your profession.",
      },
      {
        q: "Are you “HIPAA compliant” out of the box?",
        a: `Yes. ${name} is HIPAA compliant, with encryption and access controls. Saying a SaaS is “HIPAA certified” is marketing shorthand. Compliance is a shared responsibility. Contact support@aptacall.ai before you put PHI on the line so we can confirm your configuration.`,
      },
      {
        q: "How does pricing work?",
        a: `${name} plans differ in included conversations, channels (including WhatsApp), providers, locations, website crawl pages and connectors. A conversation counts the same on any channel. On paid plans, extra conversations are billed at the plan's overage rate; trials stop at the limit; voicemail, no-answer, busy and failed outbound calls don't count. Outbound sequences are a paid add-on. Live details are on the pricing page.`,
      },
      {
        q: "How do we get help after signup?",
        a: "Use this FAQ and the Knowledge Base for how-tos. For account issues, email support@aptacall.ai from your registered domain and include the org name. Screenshots of the failing settings page beat vague “chat doesn’t work” reports every time.",
      },
    ],
  },
];

export const faqClosing = {
  pill: "Support & onboarding",
  title: "Still have questions?",
  lead: "Browse the Knowledge Base for setup guides, or start a free trial. Email support@aptacall.ai if you need a hand.",
  button: "Start free trial",
  note: {
    before: "Prefer step-by-step setup docs? Open the ",
    link: "Knowledge Base",
    after: " directly.",
  },
};
