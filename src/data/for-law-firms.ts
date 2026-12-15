// Copy and structured data for /for/law-firms.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const lawMeta = {
  title: `Law Firm Answering Service & AI Receptionist | ${name}`,
  description: `AI receptionist and legal answering service for law firms. Screens callers, runs intake and books consults 24/7. Free trial, no credit card.`,
};

export const lawLinks = {
  trial: "#start",
  demo: nav.demo.href,
  features: `${base}/features`,
  integrations: `${base}/#integrations`,
};

export const lawHero = {
  eyebrow: "For law firms & solo attorneys",
  titleBefore: "AI receptionist for",
  titleAccent: "law firms",
  lead: `AI receptionist and legal answering service for law firms and attorneys in the US and Canada. It answers every call and website chat, runs your intake questions, screens the matter, and books the consultation, 24/7, even when you are in court.`,
  marketLine: "Serving law firms and solo attorneys across the US and Canada.",
  checks: [
    "Law firm answering after hours",
    "Screens potential clients your way",
    "Books consults into Google Calendar or Outlook",
    "Free 15-day trial, no credit card",
  ],
  actions: { trial: "Start free trial", demo: "Book a demo", tryLive: "Try live AI" },
  callMeTitle: "Hear the intake agent yourself. Enter your number for a live call:",
  visualCard: {
    banner: "12:30 PM. Calling on her lunch break.",
    firm: "Incoming call: Riverside Law Group",
    quote: "Priya: I was in a car accident last week. I'd like to talk to a lawyer.",
    status: "Matter screened · Consult booked",
  },
};

export const lawIntake = {
  eyebrow: "Built for your practice",
  titleBefore: "Intake tuned to",
  titleAccent: "your area of law.",
  lead: "Select a practice area to inspect the intake details captured—with strict guardrails so the AI never gives legal advice.",
  areas: [
    {
      key: "pi",
      title: "Personal Injury",
      body: "Incident details, dates, injuries; fast consult booking.",
      fields: ["Date & location of incident", "Injury / medical status", "Opposing party (conflict check)"],
    },
    {
      key: "family",
      title: "Family Law",
      body: "Sensitive divorce, custody, and support inquiries with calm, consistent intake.",
      fields: ["Matter type (custody, divorce, support)", "County / jurisdiction", "Urgent court dates"],
    },
    {
      key: "criminal",
      title: "Criminal Defense",
      body: "Urgent after-hours calls answered instantly and consults booked.",
      fields: ["Charge / arrest status", "Jurisdiction & upcoming hearing", "Immediate callback or morning slot"],
    },
    {
      key: "estate",
      title: "Estate & Probate",
      body: "Qualify wills, trusts, and probate matters; schedule planning sessions.",
      fields: ["Planning vs. active probate", "State of residence", "Preferred consult format"],
    },
    {
      key: "corporate",
      title: "Business & Corporate",
      body: "Triage contract, formation, and dispute inquiries and route to the right attorney.",
      fields: ["Company & matter category", "Timeline / deadline", "Opposing party name"],
    },
    {
      key: "immigration",
      title: "Immigration",
      body: "Works in 20+ languages, screens case types/timelines, books consults across time zones 24/7.",
      fields: ["Visa / petition category", "Preferred language (20+)", "Current filing deadline"],
    },
  ],
  guardrailNote: "Never gives legal advice: leaves legal questions strictly to attorneys while capturing clean conflict-check & intake details.",
};

export const lawWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Your intake desk, live in",
  titleAccent: "under 10 minutes.",
  steps: [
    {
      num: "01",
      title: "Train on your firm",
      body: "Connect website (crawled up to plan page cap), practice areas, intake script, conflict questions, and FAQs.",
    },
    {
      num: "02",
      title: "Answer every channel",
      body: "Branded chat widget + dedicated number for instant 24/7 AI intake.",
    },
    {
      num: "03",
      title: "Screen & book",
      body: "Runs questions, checks real-time availability, books qualified consultations into calendar with reminders.",
    },
  ],
  illustrativeExample: {
    label: "Illustrative example · 8:00 PM",
    body: `A potential client calls after an accident at 8 PM; ${name} captures intake details with no legal advice and books a morning consultation.`,
  },
  actionSection: {
    eyebrow: "See it in action",
    titleBefore: "Intake that captures the matter.",
    titleAccent: "Without pretending to be counsel.",
    sampleCall: {
      title: "Sample call · Generic demo clip",
      body: "Hear how AptaCall runs calm legal intake, captures conflict-check details, and books consultations without giving legal advice.",
      lines: [
        { at: "0:04", speaker: "AI", text: "Riverside Law Group, intake desk. How can I help you today?" },
        { at: "0:12", speaker: "Caller", text: "I was in a car accident last week and would like to speak with an attorney." },
        { at: "0:20", speaker: "AI", text: "I can collect your incident date and conflict-check details and book a consult for tomorrow." },
      ],
    },
    outcomeCaption: "Consultation booked directly on your attorney calendar with intake notes attached.",
    chatQuote: "Hi, how does filing for custody work in Texas and when can I speak with an attorney?",
    chatReply: "I can share our firm's published overview and collect a few conflict-check details so an attorney can advise you. Would tomorrow at 10:00 AM work?",
  },
};

export const lawIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Plugs into the calendars and CRMs",
  titleAccent: "law firms already use.",
  lead: "One-way sync on supported plans, plus Zapier, webhooks, and HTTP tools for legal practice-management systems.",
  items: [
    { key: "google-calendar", title: "Google Calendar" },
    { key: "outlook", title: "Outlook / Exchange" },
    { key: "google-meet", title: "Google Meet" },
    { key: "gmail", title: "Gmail" },
    { key: "microsoft-teams", title: "Microsoft Teams" },
    { key: "hubspot", title: "HubSpot" },
    { key: "zoho-crm", title: "Zoho CRM" },
    { key: "zapier", title: "Zapier" },
  ],
};

export const lawGuides = [
  { label: "AI Receptionist for Law Firms", href: `${base}/ai-receptionist` },
  { label: "Legal Answering Service vs Virtual Receptionist", href: `${base}/blogs/category/industry` },
  { label: "AI Receptionist vs Answering Service vs IVR", href: `${base}/ai-answering-service` },
  { label: "Financial Advisors", href: `${base}/for/financial-advisors` },
  { label: "Insurance Agents", href: `${base}/for/insurance-agents` },
  { label: "See plans and pricing", href: `${base}/pricing` },
];

export const lawFaq = {
  eyebrow: "FAQs",
  title: "Questions attorneys ask us.",
  lead: "Legal advice boundaries, conflict checks, confidentiality, and 20+ language intake.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to test legal intake live? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: "What is an AI receptionist for law firms?",
      a: "Answers phone and chat 24/7, runs your intake script, screens potential clients, and books consultations without giving legal advice.",
    },
    {
      q: "Is AptaCall a legal answering service for law firms?",
      a: "Yes, covers after-hours and overflow and books qualified consultations into calendar.",
    },
    {
      q: "How much does it cost? Is there a free trial?",
      a: "Priced by included conversations per month + overage rate on paid plans; free trial, no credit card required (see pricing).",
    },
    {
      q: "Do you serve law firms in the US and Canada?",
      a: "Yes.",
    },
    {
      q: "Does the AI give legal advice?",
      a: "No. Answers general info about firm/practice areas, screens callers, and leaves legal questions to attorneys.",
    },
    {
      q: "Can it handle legal intake and screen potential clients?",
      a: "Yes, asks practice area, jurisdiction, opposing party (conflict checks), timeline, and books qualified matters or routes/declines non-fits.",
    },
    {
      q: "Can it answer calls and chats after hours?",
      a: "Yes, 24/7 nights, weekends, and holidays.",
    },
    {
      q: "How does it handle confidential information?",
      a: "Captures intake details securely and routes to your team; built with regulated industries in mind.",
    },
    {
      q: "Can it book consultations into my calendar?",
      a: "Yes, Google Calendar and Outlook with reminders; HubSpot/Zoho CRM on supported plans; Zapier for other tools.",
    },
    {
      q: "How long does it take to set up?",
      a: "Most law firms are live in under 10 minutes.",
    },
    {
      q: "Can it answer calls in Spanish and other languages?",
      a: "Yes, 20+ languages in US and Canada.",
    },
  ],
};

export const lawClosing = {
  pill: "Free trial, no credit card required",
  title: "Stop sending cases to the firm that answered first.",
  lead: `Screen inquiries and book qualified consultations 24/7 with ${name}.`,
  button: "Start free trial",
  note: {
    before: "Or try ",
    link: "Call Me",
    after: " at the top of the page for a live demo.",
  },
};
