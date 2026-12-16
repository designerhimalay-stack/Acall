// Copy and structured data for the AI Customer Service page (/ai-customer-service).
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const serviceMeta = {
  title: `AI Customer Service for Calls and Chat | ${name}`,
  description: `${name} answers common questions, account and order questions, reschedules and cancels, and hands off to your staff when a person is needed.`,
};

export const serviceLinks = {
  trial: `${base}/pricing`,
  demo: nav.demo.href,
};

export const serviceHero = {
  eyebrow: "AI customer service",
  titleBefore: "Customer service that answers right away and",
  titleAccent: "knows when to hand off.",
  lead: `Your customers get answers without waiting on hold, and your staff gets time back for the conversations that need them. ${name} answers from your own content, helps with appointments and hands off with context.`,
  marketLine: "Serving service businesses across the United States and Canada.",
  checks: [
    "Answers common questions from your website and documents",
    "Helps with account and order questions through your connected systems",
    "Reschedules and cancels appointments in the same conversation",
    "Hands off to your staff with the full context",
    "Free 15-day trial, no credit card",
  ],
  actions: {
    trial: "Start free trial",
    demo: "Book a demo",
    tryLive: "Try live AI",
  },
  callMeTitle: "Hear the answering agent yourself. Enter your number for a live call:",
  caption: "What your front desk sees after a reschedule: the new time already on the calendar.",
};

export const resolutionConsole = {
  eyebrow: "Interactive resolution console",
  titleBefore: "Resolve routine requests.",
  titleAccent: "Escalate edge cases with full context.",
  lead: "Test how one agent answers policies from your docs, updates live appointments, and hands off cleanly when a human should step in.",
  modes: [
    {
      id: "reschedule",
      label: "Sunday Reschedule",
      channel: "Phone · Calendar Live Update",
      customerMsg: "Hi, I need to move my Monday 9 AM personal training session to Tuesday afternoon.",
      aiMsg: "I checked Marcus's calendar—Tuesday at 3:00 PM is open. I've moved your session and emailed the updated invite.",
      badge: "Calendar updated · 0 voicemail backlog",
      detail: "Monday morning starts with the new time already synced.",
    },
    {
      id: "faq",
      label: "Policy & Pricing FAQ",
      channel: "Website Chat · Knowledge Base",
      customerMsg: "What's your 24-hour cancellation policy and where do I park?",
      aiMsg: "Cancellations made 24+ hours ahead carry no fee. Free client parking is behind the building off Elm Street.",
      badge: "Cited from your Policies.pdf",
      detail: "Zero guessed policies—every answer comes from uploaded docs.",
    },
    {
      id: "handoff",
      label: "Account Lookup → Handoff",
      channel: "WhatsApp · Custom Tool + Escalation",
      customerMsg: "Can I apply an expired credit from last year toward an annual package?",
      aiMsg: "I see your membership status via our billing lookup, and exceptions go to our studio manager. I'm emailing them this full thread for a callback today.",
      badge: "Escalated with summary + transcript",
      detail: "Customer doesn't have to repeat themselves to staff.",
    },
  ],
};

export const serviceCapabilities = {
  eyebrow: "Help your customers can get at any hour",
  titleBefore: "Every routine question covered,",
  titleAccent: "every handoff clean.",
  lead: "Phone, website chat, email, and WhatsApp share the same trained answers and calendar rules.",
  items: [
    {
      key: "crawl",
      title: "Common questions.",
      body: "Hours, services, published prices, policies and directions answered from your own content.",
    },
    {
      key: "crm",
      title: "Account and order questions.",
      body: "On supported plans, custom tools connect the agent to your own system to look up details.",
    },
    {
      key: "reschedule",
      title: "Reschedule and cancel.",
      body: "Customers change or cancel an appointment in the same call or chat, and the calendar updates.",
    },
    {
      key: "escalate",
      title: "Hand-off with context.",
      body: "Transfer, callback or email to your staff with what the customer already said.",
    },
    {
      key: "channels",
      title: "Every channel.",
      body: "Phone, website chat, email and WhatsApp (on plans that include it), with one trained agent.",
    },
    {
      key: "log",
      title: "Review every conversation.",
      body: "Summaries and transcripts show what customers asked and how they were helped.",
    },
  ],
};

export const serviceWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Four steps to calm,",
  titleAccent: "24/7 customer support.",
  steps: [
    {
      num: "01",
      title: "Train it on your answers.",
      body: "Add your website, policies and documents so answers match how your business works.",
    },
    {
      num: "02",
      title: "Connect your systems.",
      body: "On supported plans, custom tools let the agent look up account or order details in your own system.",
    },
    {
      num: "03",
      title: "Let it help.",
      body: "On calls, chat, WhatsApp and email, it answers, updates appointments and confirms what changed.",
    },
    {
      num: "04",
      title: "Hand off when needed.",
      body: "When a person should step in, it transfers, schedules a callback or emails your staff with the details.",
    },
  ],
  illustrativeExample: {
    label: "Training studio · Sunday",
    body: `A gym member calls on Sunday to move her personal training session; ${name} finds a new time, updates the trainer's calendar, and confirms by email so Monday morning has no voicemail backlog.`,
  },
};

export const serviceHandoff = {
  eyebrow: "Human handoff",
  titleBefore: "When a person is",
  titleAccent: "the right answer.",
  lead: "If something is missing from your content, the agent hands off instead of guessing.",
  pillars: [
    { key: "shield", title: "Your rules", body: "Decide exactly when the agent should transfer, schedule a callback, or escalate." },
    { key: "log", title: "Context kept", body: "Staff receive the full summary and transcript with every handoff—no repeating." },
    { key: "hours", title: "Still 24/7", body: "Routine questions and reschedules stay covered around the clock while humans handle exceptions." },
  ],
};

export const serviceFits = {
  eyebrow: "Where it fits",
  titleBefore: "Customer service for",
  titleAccent: "appointment-led teams.",
  items: [
    {
      title: "Clinics",
      body: `Answer scheduling and policy questions, and reschedule visits. ${name} gives no medical advice.`,
      href: `${base}/for/clinics`,
    },
    {
      title: "Salons and spas",
      body: "Handle questions about services and move bookings around.",
      href: `${base}/for/salons-spas`,
    },
    {
      title: "Property management",
      body: "Answer resident questions and log requests for your team.",
      href: `${base}/for/property-management`,
    },
    {
      title: "Fitness trainers and yoga studios",
      body: "Answer class and membership questions and update sessions.",
      href: `${base}/for/fitness-trainers`,
    },
    {
      title: "Insurance agents",
      body: "Answer common questions and pass policy changes to your team.",
      href: `${base}/for/insurance-agents`,
    },
  ],
};

export const serviceGuides = [
  { label: "AI Receptionist", href: `${base}/ai-receptionist` },
  { label: "AI Answering Service", href: `${base}/ai-answering-service` },
  { label: "AI Appointment Booking", href: `${base}/ai-appointment-booking` },
  { label: "Lead Qualification", href: `${base}/ai-lead-qualification` },
  { label: "Features", href: `${base}/features` },
];

export const serviceFaq = {
  eyebrow: "FAQs",
  title: "Questions about AI customer service.",
  lead: "Knowledge boundaries, custom tool lookups, rescheduling, and staff handoffs.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to test the tone? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: "What questions can AptaCall answer?",
      a: "Questions covered by your website and documents, such as hours, services, policies and directions. If something is missing, it hands off instead of guessing.",
    },
    {
      q: "Can it help with account or order questions?",
      a: "Yes, when you connect your own system with custom tools on a supported plan, so the agent can look up the details.",
    },
    {
      q: "Can customers reschedule or cancel?",
      a: "Yes. They can change or cancel an appointment in the same call or chat, and your calendar updates.",
    },
    {
      q: "When does it hand off to my staff?",
      a: "When your rules say a person should step in, or when it cannot answer. It can transfer, schedule a callback or email your staff.",
    },
    {
      q: "Which channels does it cover?",
      a: "Phone, website chat, email and, on plans that include it, WhatsApp.",
    },
    {
      q: "Can I see what customers asked?",
      a: "Yes. Every conversation is logged with a summary and transcript.",
    },
  ],
};

export const serviceClosing = {
  pill: "Free trial, no credit card required",
  title: "Give your customers answers and your staff time back.",
  lead: `Start your free trial and train ${name} on your own content.`,
  button: "Start free trial",
  note: {
    before: "Or try ",
    link: "Call Me",
    after: " at the top of the page for a live demo.",
  },
};
