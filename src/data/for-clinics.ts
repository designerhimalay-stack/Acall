// Copy and structured data for /for/clinics.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const clinicsMeta = {
  title: `Medical Answering Service & AI Receptionist | ${name}`,
  description: `AI medical receptionist and clinic answering service. Answers after-hours calls and books visits 24/7. HIPAA compliant. Free trial, no credit card.`,
};

export const clinicsLinks = {
  trial: "#start",
  demo: nav.demo.href,
  features: `${base}/features`,
  integrations: `${base}/#integrations`,
  pricing: `${base}/pricing`,
};

export const clinicsHero = {
  eyebrow: "For clinics & medical practices",
  titleBefore: "AI medical receptionist and",
  titleAccent: "clinic answering service",
  lead: `${name} is an AI medical receptionist and clinic answering service for practices in the US and Canada. It answers your clinic line and website chat, follows your approved scripts, and books appointments 24/7, so patients aren't left on voicemail after hours.`,
  marketLine: "Serving clinics and medical practices across the US and Canada.",
  proofLine: "Clinics and medical offices capture after-hours callers, without inventing medical advice.",
  checks: [
    "After-hours medical office answering",
    "Books visits into your calendar",
    "HIPAA compliant + approved scripts. Signs a BAA on request.",
    "Free 15-day trial, no credit card",
  ],
  actions: { trial: "Start free trial", demo: "Book a demo", tryLive: "Try live AI" },
  callMeTitle: "Hear the clinic answering agent yourself. Enter your number for a live call:",
  visualCard: {
    timeBanner: "7:10 AM. The clinic opens at 8.",
    clinicName: "Incoming call: Maple Street Family Clinic",
    callerLine: "Maria: Hi, my son has an earache. Can he be seen today?",
    outcome: "Same-day sick visit booked · 9:15 AM",
  },
};

export const clinicsTriage = {
  eyebrow: "Built for your practice",
  titleBefore: "Coverage tuned to",
  titleAccent: "ambulatory care.",
  lead: "Select a clinic workflow to see how approved scripts and HIPAA guardrails apply—without inventing clinical advice.",
  specialties: [
    {
      key: "primary",
      title: "Primary Care",
      body: "Capture new-patient and sick-visit requests and book into open slots.",
      rule: "Approved script: share hours, accepted insurance FAQs, and open sick-visit times.",
      escalation: "Clinical symptoms route directly to triage nurse/on-call line per your rules.",
    },
    {
      key: "specialty",
      title: "Specialty Clinics",
      body: "Route by service line and schedule consults with the right provider.",
      rule: "Approved script: match referral/consult type to eligible specialist calendar.",
      escalation: "Pre-procedure questions outside docs trigger staff callback.",
    },
    {
      key: "urgent",
      title: "Urgent / Walk-in",
      body: "Answer overflow calls and book same-day or next-available visits.",
      rule: "Approved script: confirm walk-in hours, site address, and reserve same-day slot.",
      escalation: "Emergency keywords instruct 911 / immediate clinical transfer.",
    },
    {
      key: "therapy",
      title: "Therapy & Counseling",
      body: "Handle intake questions and book sessions after hours.",
      rule: "Approved script: collect intake preferences privately and offer initial consult times.",
      escalation: "Urgent distress protocols hand off immediately per clinic instructions.",
    },
    {
      key: "multi",
      title: "Multi-location Groups",
      body: "Offer the right site and provider based on your rules.",
      rule: "Approved script: check requested clinic location hours and provider schedule first.",
      escalation: "Cross-location transfers route to central coordinator on request.",
    },
  ],
  hipaaCard: {
    title: "HIPAA compliant workflows",
    body: `${name} is HIPAA compliant; agent sticks to approved scripts and signs a BAA on request.`,
    badges: ["HIPAA compliant", "BAA on request", "20+ languages (incl. Spanish)", "Zero clinical advice"],
  },
};

export const clinicsWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Your clinic phone, covered in",
  titleAccent: "under 10 minutes.",
  steps: [
    {
      num: "01",
      title: "Train on your clinic",
      body: "Connect website and add hours, services, insurance FAQs you allow the bot to share, and booking rules.",
    },
    {
      num: "02",
      title: "Answer every channel",
      body: "Forward existing number and embed chat (porting an existing number depends on your market).",
    },
    {
      num: "03",
      title: "Screen & book",
      body: "Confirms availability and books appointments into calendar with reminders to cut no-shows.",
    },
  ],
  illustrativeExample: {
    label: "Illustrative example · Lunch break",
    body: "A parent calls a family clinic during the lunch break; AptaCall books a sick visit for the afternoon and the staff see it when they get back.",
  },
  actionSection: {
    eyebrow: "See it in action",
    titleBefore: "Answering that books the visit,",
    titleAccent: "without playing doctor.",
    sampleCall: {
      title: "Sample call · Generic demo clip",
      body: "Hear how AptaCall greets patients calmly, stays strictly inside your approved knowledge base, and books open visits.",
      lines: [
        { at: "0:04", speaker: "AI", text: "Maple Street Family Clinic, how can I help today?" },
        { at: "0:12", speaker: "Parent", text: "My son has an earache—can he be seen this afternoon?" },
        { at: "0:20", speaker: "AI", text: "We have a 2:30 PM visit with Dr. Chen. Let's confirm your contact details." },
      ],
    },
    outcomeCaption: "Clinic visits booked directly onto your calendar while staff stay with in-person patients.",
    chatDemo: {
      title: "Clinic website chat",
      body: "A visitor on your services page asks about new-patient visits; chat answers from your content, collects contact details, and books an appointment on the spot.",
      visitor: "Are you accepting new patients and do you take BlueCross?",
      agent: "Yes, we're accepting new patients and list accepted plans on our site. I have Thursday at 10:00 AM open for an intake visit—shall I book that?",
    },
  },
};

export const clinicsIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Plugs into the calendars and CRMs",
  titleAccent: "clinics already use.",
  lead: "One-way sync from AptaCall on supported plans, plus webhooks and custom HTTP tools for practice-management systems.",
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

export const clinicsScenarios = {
  eyebrow: "Illustrative scenarios",
  titleBefore: "How clinics use",
  titleAccent: `${name}.`,
  items: [
    {
      cite: "Multi-provider primary care · after-hours booking",
      quote: "After-hours callers used to sit in voicemail until Monday; now they book overnight.",
    },
    {
      cite: "Specialty clinic · HIPAA compliant answering",
      quote: "Follows scripts and never invents clinical advice; staff only see booked visits.",
    },
    {
      cite: "Solo practice · doctors answering service",
      quote: "Setup took minutes; patients hear a real receptionist tone, not a robot tree.",
    },
  ],
};

export const clinicsGuides = [
  { label: "HIPAA Compliant Medical Answering Service (2026)", href: `${base}/blogs/category/industry` },
  { label: "Medical Answering Service Cost (2026)", href: `${base}/pricing` },
  { label: "AI Voice Agents for Healthcare Appointment Booking", href: `${base}/ai-appointment-booking` },
  { label: "Veterinary Clinics", href: `${base}/for/veterinary` },
  { label: "Dentists", href: `${base}/for/dentists` },
  { label: "Fitness Trainers", href: `${base}/for/fitness-trainers` },
  { label: "See plans and pricing", href: `${base}/pricing` },
];

export const clinicsFaq = {
  eyebrow: "FAQs",
  title: "Questions clinics ask us.",
  lead: "HIPAA compliance, BAA availability, clinical safety boundaries, Spanish support, and setup time.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear the clinic tone? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: "What is an AI medical receptionist?",
      a: `It answers phone and website chat 24/7, follows approved scripts, and books visits into your calendar without giving medical advice. Built for clinics and medical practices in the US and Canada.`,
    },
    {
      q: "Is AptaCall a clinic answering service?",
      a: "Yes. It covers after-hours and overflow calls so patients book instead of hitting voicemail, using your approved knowledge base and booking rules.",
    },
    {
      q: "What is a medical answering service?",
      a: `It picks up calls when staff can't (after hours, lunch, busy times), takes details, and routes or books; ${name} answers live and books the visit instead of just taking a message.`,
    },
    {
      q: "How much does it cost? Is there a free trial?",
      a: "Priced by included conversations per month with a per-conversation overage rate on paid plans; free trial with no credit card required (see pricing).",
    },
    {
      q: "Do you serve clinics in the US and Canada?",
      a: "Yes.",
    },
    {
      q: "Is this a HIPAA compliant answering service?",
      a: "Yes. AptaCall is HIPAA compliant, shares only your approved knowledge base and booking rules, does not invent clinical advice, and signs a BAA on request.",
    },
    {
      q: "Can it handle after hours medical office calls?",
      a: "Yes, 24/7 on phone and website chat.",
    },
    {
      q: "Will it give medical advice?",
      a: "No. It answers from approved content (hours, services, how to book) and routes clinical questions to your team.",
    },
    {
      q: "Can it book into our calendar?",
      a: "Yes, Google Calendar or Outlook with reminders.",
    },
    {
      q: "How long does setup take?",
      a: "Most clinics are live in under 10 minutes after connecting site, services, and calendar.",
    },
    {
      q: "Does it replace our daytime front desk?",
      a: "It can cover overflow and after hours, or run 24/7.",
    },
    {
      q: "Can it answer patients in Spanish and other languages?",
      a: "Yes, supports 20+ languages in the US and Canada.",
    },
  ],
};

export const clinicsClosing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "Stop losing patients to the clinic that answered first.",
  lead: `Put a HIPAA-compliant AI medical receptionist on your clinic line in under 10 minutes.`,
  button: "Start free trial",
  note: {
    before: "Or try ",
    link: "Call Me",
    after: " at the top of the page for a live demo.",
  },
};
