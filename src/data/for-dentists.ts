// Copy and structured data for /for/dentists.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const dentistsMeta = {
  title: `Dental Answering Service & AI Receptionist | ${name}`,
  description: `AI receptionist and dental answering service for dental offices. Books cleanings, consults & emergencies 24/7. Free trial, no credit card.`,
};

export const dentistsLinks = {
  trial: "#start",
  demo: nav.demo.href,
  features: `${base}/features`,
  integrations: `${base}/#integrations`,
  answering: `${base}/ai-answering-service`,
};

export const dentistsHero = {
  eyebrow: "For dental front desks",
  titleBefore: "Your front desk can focus on",
  titleAccent: "the patient in front of them.",
  lead: `${name} answers new patient calls, books cleanings around each provider's schedule and takes the after-hours calls, so your team starts the morning with a fuller schedule and no voicemail backlog.`,
  marketLine: "Serving dental practices across the United States and Canada.",
  proofLine: "Dental offices capture after-hours callers and new-patient inquiries without staff staying late.",
  checks: [
    "Dental answering day and night",
    "Books cleanings, consults & emergencies",
    "AI receptionist trained on your office",
    "Free 15-day trial, no credit card",
  ],
  actions: { trial: "Start free trial", demo: "Book a demo", tryLive: "Try live AI" },
  callMeTitle: "Hear the dental receptionist yourself. Enter your number for a live call:",
  visualCard: {
    caller: "Incoming call (512) 555-0142",
    note: "Saturday morning · New patient cleaning",
    booked: "Booked Tuesday · 10:00 AM",
  },
};

export const dentistsProblem = {
  eyebrow: "The empty-chair problem",
  titleBefore: "Patients book with the office",
  titleAccent: "that picks up.",
  withoutTitle: "The evening emergency · Voicemail fills chairs for your competitors.",
  without: [
    "After-hours dental callers hit voicemail and search for another dentist.",
    "Hygienists and doctors can't answer while treating patients.",
    "Website visitors browse services then leave without booking.",
    "Weekend and holiday coverage is expensive with traditional services.",
  ],
  withTitle: "With AptaCall · A dental virtual receptionist that never leaves the desk.",
  withPoints: [
    "Every call and chat is answered live, in seconds, around the clock.",
    "The AI uses your services, insurance FAQs, and booking rules. No freestyle clinical advice.",
    "Cleanings, consults, and urgent slots book into your real calendar.",
    "You open to booked appointments, not a stack of callbacks.",
  ],
};

export const dentistsCoverage = {
  eyebrow: "Built for dental practices",
  titleBefore: "Intake tuned to how",
  titleAccent: "dental offices book.",
  lead: "How AptaCall qualifies inquiries and matches the right dental chair—HIPAA compliant, zero freestyle clinical advice.",
  types: [
    {
      key: "tooth",
      title: "General Dentistry",
      body: "Book cleanings, exams, and new-patient visits into open slots.",
      rule: "Matches hygienist or doctor chair availability + sends reminders.",
    },
    {
      key: "spark",
      title: "Cosmetic & Whitening",
      body: "Capture consult requests and schedule evaluations.",
      rule: "Shares published consult info & captures aesthetic goals.",
    },
    {
      key: "urgent",
      title: "Emergency Triage",
      body: "Answer after-hours pain calls and book next-available urgent visits per your rules.",
      rule: "Gathers details, shares approved emergency instructions, books urgent slot or escalates.",
      href: `${base}/ai-answering-service`,
      linkLabel: "Explore dental answering service",
    },
    {
      key: "clinic",
      title: "Pediatric Dentistry",
      body: "Help parents schedule kids' appointments outside school hours.",
      rule: "Offers late-afternoon or Saturday slots automatically.",
    },
    {
      key: "matching",
      title: "Ortho & Aligners",
      body: "Qualify interest and book consults with the right provider.",
      rule: "Routes clear-aligner & ortho inquiries straight to consult slots.",
    },
    {
      key: "locations",
      title: "Multi-location Groups",
      body: "Offer the right office and doctor based on routing rules.",
      rule: "Checks requested branch hours and open chairs first.",
    },
  ],
};

export const dentistsWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Your dental front desk,",
  titleAccent: "live in minutes.",
  steps: [
    {
      num: "01",
      title: "Train on your practice",
      body: "Connect website, services, hours, approved insurance notes, and open appointment types.",
    },
    {
      num: "02",
      title: "Answer every channel",
      body: "Get a dedicated number and embed chat for instant reach with no missed after-hours calls.",
    },
    {
      num: "03",
      title: "Book the chair",
      body: "Checks real-time availability and books appointments with reminders to reduce no-shows.",
    },
  ],
  illustrativeExample: {
    label: "Illustrative example · Saturday morning",
    body: `A new patient calls on Saturday morning; ${name} books a cleaning and exam for Tuesday so the front desk starts the week with a fuller schedule.`,
  },
  sampleCall: {
    title: "Sample call · Generic demo clip",
    body: "Hear how AptaCall answers new patient calls, checks hygienist availability, and confirms cleanings without inventing clinical advice.",
    lines: [
      { at: "0:04", speaker: "AI", text: "BrightSmile Dental, how can I help you today?" },
      { at: "0:12", speaker: "Patient", text: "Hi, I'm new to the area and looking to book a cleaning and exam." },
      { at: "0:20", speaker: "AI", text: "We have Tuesday at 9:30 AM open with our hygienist. Shall I lock that in?" },
    ],
  },
  outcomeCaption: "Cleanings, consults, and urgent slots land straight on your office calendar.",
  chatHighlight: {
    visitor: "Hi, I'm a new patient—do you take Delta Dental and have any morning cleanings?",
    agent: "We share accepted insurance notes from our website and have Tuesday at 9:30 AM open for a new-patient cleaning & exam. Shall I book that for you?",
  },
};

export const dentistsIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Plugs into the calendars and CRMs",
  titleAccent: "dental offices already use.",
  lead: "One-way sync on supported plans, plus webhooks and custom HTTP tools for dental practice-management systems.",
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

export const dentistsScenarios = {
  eyebrow: "Illustrative scenarios",
  titleBefore: "How dental practices use",
  titleAccent: `${name}.`,
  items: [
    {
      cite: "GP dental office · dental answering service",
      quote: "Teams stopped losing evening callers; chairs fill overnight.",
    },
    {
      cite: "Multi-doctor practice · dental virtual receptionist",
      quote: "Books cleanings and consults while the front desk stays with patients in the chair.",
    },
    {
      cite: "Solo dental practice · answering service",
      quote: "Serves as after-hours front desk when staff can't answer during procedures.",
    },
  ],
};

export const dentistsGuides = [
  { label: "AI Voice Agents for Healthcare Booking", href: `${base}/ai-appointment-booking` },
  { label: "Appointment Reminders Cut No-Shows", href: `${base}/ai-receptionist` },
  { label: "HIPAA Compliant Medical Answering Service", href: `${base}/for/clinics` },
  { label: "Clinics & Medical Practices", href: `${base}/for/clinics` },
  { label: "Salons & Spas", href: `${base}/for/salons-spas` },
  { label: "See plans and pricing", href: `${base}/pricing` },
];

export const dentistsFaq = {
  eyebrow: "FAQs",
  title: "Questions dentists ask us.",
  lead: "HIPAA compliance, after-hours dental emergencies, chair booking, and clinical guardrails.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want a live demo call? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: "What is an AI receptionist for dentists?",
      a: "Answers phone and website chat 24/7, follows approved scripts, and books cleanings, consults, and urgent slots without inventing clinical advice.",
    },
    {
      q: "Is AptaCall a dental answering service?",
      a: "Yes, works on dental office lines (including after-hours) and website chat, booking into calendar.",
    },
    {
      q: "How much does it cost? Is there a free trial?",
      a: "Priced by included conversations per month + per-conversation overage rate on paid plans; free trial, no credit card required (see pricing).",
    },
    {
      q: "Do you serve dental practices in the US and Canada?",
      a: "Yes.",
    },
    {
      q: "Is this a HIPAA compliant answering service?",
      a: "Yes, HIPAA compliant; shares only approved knowledge base and booking rules and does not invent clinical advice.",
    },
    {
      q: "Can it act as a dental virtual receptionist?",
      a: "Yes, follows scripts for hours, services, booking rules, and FAQs.",
    },
    {
      q: "Does it handle after-hours dental emergencies?",
      a: "Gathers details, shares approved emergency instructions, and books next available urgent slot or escalates per rules.",
    },
    {
      q: "Will it give clinical dental advice?",
      a: "No, sticks to approved content and booking; treatment questions are left for your clinical team.",
    },
    {
      q: "Can it book into our practice calendar?",
      a: "Yes, Google Calendar or Outlook with reminders.",
    },
    {
      q: "How long does setup take?",
      a: "Most dental offices are live in under 10 minutes.",
    },
  ],
};

export const dentistsClosing = {
  pill: "Free trial, no credit card required",
  title: "Stop sending new patients to the dentist that answered first.",
  lead: `Fill cleanings, consults, and urgent slots 24/7 with ${name}.`,
  button: "Start free trial",
  note: {
    before: "Or try ",
    link: "Call Me",
    after: " at the top of the page for a live demo.",
  },
};
