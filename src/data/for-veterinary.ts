// Copy and structured data for /for/veterinary.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const vetMeta = {
  title: `AI Receptionist for Veterinary Clinics | ${name}`,
  description: `AI receptionist and answering service for veterinary clinics. Answers calls, chat and WhatsApp, transfers urgent cases, books visits. Free trial.`,
};

export const vetLinks = {
  trial: "#start",
  demo: nav.demo.href,
  features: `${base}/features`,
  integrations: `${base}/#integrations`,
};

export const vetHero = {
  eyebrow: "For veterinary clinics",
  titleBefore: "AI receptionist for",
  titleAccent: "veterinary clinics",
  lead: `${name} is an AI receptionist and answering service for veterinary clinics in the US and Canada. It answers calls, website chat, WhatsApp and email 24/7, answers owners' questions from your own content, transfers urgent cases to the right person and books visits into your calendar.`,
  checks: [
    "Covers evenings, weekends and busy front-desk hours",
    "Sends urgent calls to your on-call vet or emergency partner, by your rules",
    "Answers routine questions and books visits in the same conversation",
    "Free trial available · 20+ languages",
  ],
  actions: { trial: "Start free trial", demo: "Book a demo", tryLive: "Try live AI" },
  callMeTitle: "Hear the veterinary receptionist yourself. Enter your number for a live call:",
};

export const vetProblem = {
  eyebrow: "The after-hours problem",
  titleBefore: "Most worried owners call",
  titleAccent: "after you close.",
  lead: "Compare what pet owners hit on voicemail versus an AI receptionist tuned to your clinic rules.",
  withoutTitle: "Without AptaCall",
  without: [
    "After-hours calls go to voicemail.",
    "Owners of sick pets wait for a callback.",
    "Refill, boarding and hours questions tie up the front desk.",
    "Urgent details arrive scattered across messages.",
    "Website visitors leave without booking.",
  ],
  withTitle: "With AptaCall",
  withPoints: [
    "Every caller is answered, day or night.",
    "Urgent calls are transferred, or emailed to the on-call vet with full details.",
    "Routine questions are answered from your own information.",
    "Appointment requests are booked into your calendar.",
    "Chat and WhatsApp get the same answers as the phone.",
  ],
};

export const vetRouting = {
  eyebrow: "What it does",
  titleBefore: "Urgent cases routed.",
  titleAccent: "Routine requests handled.",
  lead: "Preview how one agent handles an 11 PM worried owner call, a WhatsApp refill request, and a boarding chat.",
  channels: [
    {
      id: "call",
      tab: "11 PM Urgent Call",
      channel: "Phone · On-Call Handoff",
      quote: "Dog owner calls at 11 PM worried about sudden vomiting—needs immediate guidance.",
      result: "Collects pet name, breed, symptoms & owner phone; transfers straight to on-call vet or emails full notes if unanswered. Zero medical advice from AI.",
      badge: "Transferred to on-call vet",
    },
    {
      id: "whatsapp",
      tab: "WhatsApp · Refill",
      channel: "WhatsApp Agent · Staff Email",
      quote: "Client messages on WhatsApp asking for a monthly flea/tick prescription refill.",
      result: "Records pet & client details, confirms clinic refill policy from your docs, and emails morning front-desk staff for vet sign-off.",
      badge: "Staff emailed for morning",
    },
    {
      id: "chat",
      tab: "Web Chat · Boarding",
      channel: "Clinic Website · Calendar",
      quote: "Visitor asks about holiday cat boarding requirements and availability.",
      result: "Shares vaccine/boarding rules from your uploaded guide and offers open calendar check-in slots.",
      badge: "Boarding rules shared + booked",
    },
  ],
  illustrativeExample: {
    label: "Illustrative example · 11:00 PM",
    body: `A dog owner calls at 11 PM, worried; ${name} takes details and hands the call to the on-call team right away, with no medical advice from the AI.`,
  },
};

export const vetPractices = {
  eyebrow: "Who it's for",
  titleBefore: "Built for every kind of",
  titleAccent: "animal practice.",
  items: [
    {
      key: "paw",
      title: "General practice",
      body: "Appointment requests, vaccine questions, and refill requests handled 24/7.",
    },
    {
      key: "urgent",
      title: "Emergency and after-hours care",
      body: "Consistent intake questions and urgent cases sent to the right person.",
    },
    {
      key: "hours",
      title: "Boarding and grooming",
      body: "Hours, availability, and policy questions answered from your info.",
    },
    {
      key: "locations",
      title: "Multi-location groups",
      body: "Routing rules by location, booking into the right calendar.",
    },
    {
      key: "qualify",
      title: "Specialty and referral practices",
      body: "Call and chat intake that passes details to your team.",
    },
  ],
  checklist: [
    "Answers across calls, chat, WhatsApp, and email",
    "Transfers, messages, or callbacks per your rules",
    "Emails staff with full context",
    "Books into Google Calendar or Outlook",
    "Email/WhatsApp reminders and unfinished-booking nudges",
    "Passes medical advice questions to your team (or declines them)",
  ],
};

export const vetWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Quick to",
  titleAccent: "set up.",
  steps: [
    {
      num: "01",
      title: "Train on your clinic",
      body: "Connect website and upload service lists, boarding/grooming details, hours, and FAQs.",
    },
    {
      num: "02",
      title: "Answer every owner",
      body: "Forward existing clinic number after hours and add chat widget; keep your number.",
    },
    {
      num: "03",
      title: "Route by your rules",
      body: "Decide which calls go to on-call vet, emergency partner hospital, or morning booking; every call logged with summary.",
    },
  ],
};

export const vetIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Works with the calendars and tools",
  titleAccent: "you already use.",
  lead: "One-way sync from AptaCall on supported plans, plus webhooks and custom HTTP tools.",
  note: "We do not list a ready-made connector for a specific veterinary practice management system; webhooks and custom HTTP tools connect custom stacks.",
  items: [
    { key: "google-calendar", title: "Google Calendar" },
    { key: "outlook", title: "Outlook / Exchange" },
    { key: "google-meet", title: "Google Meet" },
    { key: "gmail", title: "Gmail" },
    { key: "microsoft-teams", title: "Microsoft Teams" },
    { key: "hubspot", title: "HubSpot" },
    { key: "zoho-crm", title: "Zoho CRM" },
  ],
};

export const vetGuides = [
  { label: "Veterinary Answering Service Guide", href: `${base}/blogs/category/industry` },
  { label: "AI Receptionist vs Answering Service vs IVR", href: `${base}/ai-receptionist` },
  { label: "After-Hours Answering", href: `${base}/after-hours-answering-service` },
  { label: "Inbound Call Handling", href: `${base}/inbound-call-handling` },
  { label: "Clinics & Medical Practices", href: `${base}/for/clinics` },
  { label: "Dentists", href: `${base}/for/dentists` },
  { label: "Home Services", href: `${base}/for/home-services` },
];

export const vetSampleCall = {
  title: "Sample call · Generic demo clip",
  body: "Hear how AptaCall handles a worried pet owner after hours, collects urgent symptoms, and transfers to your on-call vet without giving medical advice.",
  lines: [
    { at: "0:04", speaker: "AI", text: "Oakridge Veterinary Clinic, after-hours desk. Is this an urgent pet issue?" },
    { at: "0:12", speaker: "Owner", text: "Yes, my dog has been vomiting tonight and looks lethargic." },
    { at: "0:20", speaker: "AI", text: "I'm transferring you to our on-call vet right now and sharing your dog's details." },
  ],
  outcomeCaption: "Urgent cases reach your on-call vet immediately; routine refills and boarding wait cleanly for morning.",
};

export const vetFaq = {
  eyebrow: "FAQs",
  title: "Questions veterinary clinics ask us.",
  lead: "After-hours urgent transfers, medical advice guardrails, WhatsApp, and 20+ languages.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want a live demo call? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: "What is an AI receptionist for veterinary clinics?",
      a: "Answers calls, chat, WhatsApp and email 24/7, answers from your content, transfers urgent calls, and books visits into calendar (US & Canada).",
    },
    {
      q: "Does it work as an after-hours answering service?",
      a: "Yes, takes details a vet needs and routes per your rules.",
    },
    {
      q: "Does it give medical advice?",
      a: "It passes medical advice questions to your team and books the visit, and can be set up to decline them.",
    },
    {
      q: "Can it transfer urgent calls to our on-call vet?",
      a: "Yes, with fallback rules (message or email if nobody answers).",
    },
    {
      q: "Can it answer questions from existing clients?",
      a: "From content you give it (hours, boarding, grooming, prep instructions); client-specific record lookup needs custom setup.",
    },
    {
      q: "Can it send emails?",
      a: "Yes, it emails staff with call details and can reply to/follow up on inbox emails.",
    },
    {
      q: "Does it work on chat and WhatsApp as well as phone?",
      a: "Yes, one agent with the same knowledge.",
    },
    {
      q: "Do we have to change our phone number?",
      a: "No, forward your existing number (turn off anytime).",
    },
    {
      q: "How much does it cost, and is there a free trial?",
      a: "See pricing for current plans; free trial with no credit card required.",
    },
    {
      q: "How long does setup take?",
      a: "Quick: connect your site, documents, and calendar, then forward your number.",
    },
    {
      q: "Does it speak other languages?",
      a: "Yes, 20+ languages, and can switch mid-conversation.",
    },
  ],
};

export const vetClosing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "Be the clinic that answers first.",
  lead: `Answer every worried pet owner day or night with ${name}.`,
  button: "Start free trial",
  note: {
    before: "Or try ",
    link: "Call Me",
    after: " at the top of the page for a live demo.",
  },
};
