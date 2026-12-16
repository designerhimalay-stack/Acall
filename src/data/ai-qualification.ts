// Copy and structured data for the AI Lead Qualification page (/ai-lead-qualification).
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const qualifyMeta = {
  title: `AI Lead Qualification for Service Teams | ${name}`,
  description: `${name} asks your intake questions on calls, chat, WhatsApp and email, then books the visit or hands the lead to your team and your CRM.`,
};

export const qualifyLinks = {
  trial: `${base}/pricing`,
  demo: nav.demo.href,
  outbound: `${base}/ai-outbound-calling`,
  integrations: `${base}/integrations`,
};

export const qualifyHero = {
  eyebrow: "AI lead qualification",
  titleBefore: "AI lead qualification on",
  titleAccent: "every call, chat and message.",
  lead: `Your team talks to the leads that are ready. ${name} asks your intake questions on every call and chat, then books the visit or hands the lead over with the answers attached.`,
  marketLine: "Serving service businesses across the United States and Canada.",
  checks: [
    "Intake questions written in your words",
    "The same questions on phone, chat, WhatsApp and email",
    "Book directly or hand off a qualified lead",
    "One-way push to HubSpot or Zoho CRM on supported plans",
    "Free 15-day trial, no credit card",
  ],
  actions: {
    trial: "Start free trial",
    demo: "Book a demo",
    tryLive: "Try live AI",
  },
  callMeTitle: "Hear the qualification agent yourself. Enter your number for a live call:",
  caption: "What your team sees after a lead call: contact details and source ready for follow-up.",
};

export const intakePlaybook = {
  eyebrow: "Interactive intake playbook",
  titleBefore: "Write your questions once.",
  titleAccent: "Route every lead cleanly.",
  lead: "Preview how one set of instructions qualifies inquiries across phone, chat, WhatsApp, and email—and pushes new contacts one-way into your CRM.",
  presets: [
    {
      id: "realestate",
      label: "Real Estate",
      questions: [
        { q: "Target neighborhood or school district?", a: "Oakridge School District" },
        { q: "Bedrooms & budget range?", a: "3-bedroom · $550k–$650k" },
        { q: "Timeline to tour?", a: "Ready this weekend" },
      ],
      outcome: "Booked showing with neighborhood agent · Sat 11:00 AM",
      crmTarget: "HubSpot Contact (1-way push)",
      sourceTag: "Website chat · Qualified",
    },
    {
      id: "law",
      label: "Law Firm",
      questions: [
        { q: "Matter type & date of incident?", a: "Auto accident · Last Tuesday" },
        { q: "Jurisdiction / state?", a: "Austin, Texas" },
        { q: "Opposing party (conflict check)?", a: "Checked & logged securely" },
      ],
      outcome: "Booked 30-min attorney consult · Zero legal advice given",
      crmTarget: "Zoho CRM Lead (1-way push)",
      sourceTag: "Inbound call · Qualified",
    },
    {
      id: "homeservices",
      label: "Home Services",
      questions: [
        { q: "Service needed?", a: "HVAC seasonal tune-up & ductwork check" },
        { q: "Property street address?", a: "214 Cedar Lane" },
        { q: "Preferred arrival window?", a: "Thursday morning" },
      ],
      outcome: "Qualified job booked on technician calendar",
      crmTarget: "Jobber / Webhook (1-way push)",
      sourceTag: "WhatsApp · Qualified",
    },
  ],
};

export const qualifyCapabilities = {
  eyebrow: "Qualification that matches how you sell",
  titleBefore: "Your questions.",
  titleAccent: "Your handoff rules.",
  lead: "Screen inquiries consistently across every channel and push qualified contacts into your CRM.",
  items: [
    {
      key: "qualify",
      title: "Your questions, your definition.",
      body: "You define what counts as a qualified lead and what the agent asks.",
    },
    {
      key: "channels",
      title: "One set of questions on every channel.",
      body: "Phone, website chat, WhatsApp (on plans that include it), and email use the same agent.",
    },
    {
      key: "matching",
      title: "Qualify, then book or hand off.",
      body: "Books straight onto your calendar or hands off to a person with details.",
    },
    {
      key: "crm",
      title: "CRM push, one way.",
      body: "On supported plans, pushes new contacts one way into HubSpot or Zoho CRM (Jobber and Mindbody also available).",
    },
    {
      key: "email",
      title: "Email follow-up.",
      body: "Email agent replies to inquiries, follows up on leads, and books from the inbox.",
    },
    {
      key: "log",
      title: "Review every conversation.",
      body: "Call summaries and transcripts in dashboard.",
    },
  ],
};

export const qualifyWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Four steps from inquiry",
  titleAccent: "to qualified booking.",
  steps: [
    {
      num: "01",
      title: "Write your questions.",
      body: "Add intake questions to AI instructions (applies to chat, phone, outbound, WhatsApp, and email).",
    },
    {
      num: "02",
      title: "Capture the answers.",
      body: "Collects service type, preferred time, location, and contact details.",
    },
    {
      num: "03",
      title: "Decide what happens next.",
      body: "Books visit if lead fits, or hands lead to your team.",
    },
    {
      num: "04",
      title: "Send it where you work.",
      body: `Review summary in ${name}; on supported plans contact is pushed to CRM.`,
    },
  ],
  illustrativeExample: {
    label: "Real estate team · Buyer inquiry",
    body: `A couple asks a real estate team about 3-bedroom homes near a school district; ${name} asks budget, timeline, and area, then books a showing with the neighborhood agent.`,
  },
};

export const qualifyOutbound = {
  eyebrow: "Your lists",
  titleBefore: "Follow up on",
  titleAccent: "your own lists.",
  leadBefore: "Pair inbound qualification with ",
  leadLink: "AI outbound calling",
  leadAfter: " to follow up with consented contacts by text or AI call.",
  pillars: [
    { title: "Upload contacts", body: "Start from your CRM export or consented spreadsheet upload." },
    { title: "Qualify live", body: "Run the same intake questions on outbound follow-ups during your hours." },
    { title: "Hand off clean", body: "Summaries, transcripts, and calendar bookings ready for your closers." },
  ],
};

export const qualifyFits = {
  eyebrow: "Where it fits",
  titleBefore: "Built for teams that",
  titleAccent: "qualify before booking.",
  items: [
    {
      title: "Real estate agents",
      body: "Ask budget, area and timeline, then book the showing.",
      href: `${base}/for/real-estate-agents`,
    },
    {
      title: "Law firms",
      body: `Capture matter type and contact details for intake. ${name} gives no legal advice.`,
      href: `${base}/for/law-firms`,
    },
    {
      title: "Financial advisors",
      body: "Collect what the prospect needs before the first meeting.",
      href: `${base}/for/financial-advisors`,
    },
    {
      title: "Insurance agents",
      body: "Gather coverage type and contact details and book the quote call.",
      href: `${base}/for/insurance-agents`,
    },
    {
      title: "Home services",
      body: "Qualify the job, the address and the timing before it reaches the schedule.",
      href: `${base}/for/home-services`,
    },
  ],
};

export const qualifyGuides = [
  { label: "AI Receptionist", href: `${base}/ai-receptionist` },
  { label: "AI Appointment Booking", href: `${base}/ai-appointment-booking` },
  { label: "AI Outbound Calling", href: `${base}/ai-outbound-calling` },
  { label: "Integrations", href: `${base}/integrations` },
  { label: "Real Estate Agents", href: `${base}/for/real-estate-agents` },
];

export const qualifyFaq = {
  eyebrow: "FAQs",
  title: "Questions about AI lead qualification.",
  lead: "Intake scripts, one-way CRM sync, channels, and dashboard transcripts.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to test the intake flow? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: "What can the agent ask?",
      a: "Whatever you put in your instructions. Common examples are service needed, preferred time, location and contact details.",
    },
    {
      q: "Where do qualified leads go?",
      a: "They can be booked on your calendar or handed to your team. On supported plans, the contact is also pushed to HubSpot or Zoho CRM.",
    },
    {
      q: "Does the CRM sync go both ways?",
      a: `No. The push is one way, from ${name} into your CRM.`,
    },
    {
      q: "Which channels does it work on?",
      a: "Phone, website chat, email and, on plans that include it, WhatsApp. They all use the same trained agent.",
    },
    {
      q: "Can it book instead of passing the lead on?",
      a: "Yes. When the lead fits your rules, the agent offers open times and books the visit.",
    },
    {
      q: "How do I see what was said?",
      a: "Every call is logged with a summary, and transcripts are available in your dashboard.",
    },
  ],
};

export const qualifyClosing = {
  pill: "Free trial, no credit card required",
  title: "Qualify every lead, even at 2 AM.",
  lead: `Write your questions once and let ${name} ask them on every channel.`,
  button: "Start free trial",
  note: {
    before: "Or try ",
    link: "Call Me",
    after: " at the top of the page for a live demo.",
  },
};
