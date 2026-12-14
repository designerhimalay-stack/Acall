// Copy and structured data for the AI Answering Service page (/ai-answering-service).
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const answeringMeta = {
  title: `AI Answering Service, 24/7 Call Answering | ${name}`,
  description: `${name} answers your business calls 24/7 from your own content, books appointments, schedules callbacks and sends a summary of every call.`,
};

export const answeringLinks = {
  trial: "#start",
  demo: nav.demo.href,
  pricing: `${base}/pricing`,
};

export const answeringHero = {
  eyebrow: "AI answering service",
  titleBefore: "An AI answering service that picks up",
  titleAccent: "every call, any hour.",
  lead: `Your callers reach someone helpful at any hour, and you get your evenings back. ${name} answers on your business number, answers from your own content, books appointments and sends your team a summary of every call.`,
  marketLine: "Serving service businesses across the United States and Canada.",
  checks: [
    "Answers 24/7 from your website and documents",
    "Books appointments, or schedules a callback",
    "Transfer, callback or email handoff when you want a person",
    "Every call logged with a summary",
    "Free 15-day trial, no credit card",
  ],
  actions: {
    trial: "Start free trial",
    demo: "Book a demo",
    tryLive: "Try live AI",
  },
  callMeTitle: "Hear the answering agent yourself. Enter your number for a live call:",
  caption: "What your team sees each morning: conversations already handled and people booked for the day.",
};

export const morningDigest = {
  eyebrow: "8:00 AM morning digest",
  titleBefore: "Wake up to handled calls,",
  titleAccent: "not a voicemail inbox.",
  lead: "Select any overnight call below to see the exact summary, transcript highlight, and action taken before your office opened.",
  calls: [
    {
      id: "legal",
      time: "7:42 PM",
      caller: "Evening Legal Inquiry",
      outcome: "Intake captured · Consult booked",
      duration: "2m 14s",
      summary: "Caller asked about representation after a rear-end collision. Captured incident date, location, and contact info. Zero legal advice given. Booked consult for 9:30 AM.",
      transcript: [
        { who: "AI", text: "Good evening, Riverside Law. How can I help you today?" },
        { who: "Caller", text: "I was in an accident this week and wanted to schedule a consultation." },
        { who: "AI", text: "I can collect a few intake details for our attorneys and book your morning consult." },
      ],
    },
    {
      id: "dental",
      time: "9:18 PM",
      caller: "New Dental Patient",
      outcome: "Booked cleaning · Thu 10:30 AM",
      duration: "1m 48s",
      summary: "New patient inquired about Saturday hours and cleanings. Answered hours from site knowledge base and booked Thursday 10:30 AM slot on Google Calendar.",
      transcript: [
        { who: "AI", text: "Thanks for calling BrightSmile Dental. Are you booking a new or returning visit?" },
        { who: "Caller", text: "New patient cleaning—do you have anything open later this week?" },
        { who: "AI", text: "Yes, Dr. Kim has Thursday at 10:30 AM available. Would you like me to confirm that?" },
      ],
    },
    {
      id: "callback",
      time: "11:05 PM",
      caller: "Complex Policy Question",
      outcome: "Callback scheduled · Staff emailed",
      duration: "1m 12s",
      summary: "Caller requested custom multi-site contract pricing not listed on the website. Agent declined to guess, logged details, scheduled a 9:15 AM callback, and emailed staff.",
      transcript: [
        { who: "AI", text: "I don't have custom enterprise pricing listed here, so I won't guess." },
        { who: "AI", text: "I can schedule a 9:15 AM callback with our manager and send your notes over right now." },
        { who: "Caller", text: "9:15 AM tomorrow is perfect, thank you." },
      ],
    },
  ],
};

export const answeringCapabilities = {
  eyebrow: "Answering that does more than take a message",
  titleBefore: "Live pickup, real answers,",
  titleAccent: "and clean handoffs.",
  lead: "Trained on your website and documents, answering on your business number in 20+ languages.",
  items: [
    {
      key: "number",
      title: "Answers on your number.",
      body: "Dedicated US or Canadian number, or forwarding from your existing number.",
    },
    {
      key: "crawl",
      title: "Answers from your content.",
      body: "Searches knowledge base built from your site and documents; does not guess when it does not know.",
    },
    {
      key: "availability",
      title: "Books while it answers.",
      body: "Offers open times from your calendar and confirms appointments.",
    },
    {
      key: "escalate",
      title: "Handoff on your terms.",
      body: "Transfer call, schedule callback, or email staff with context.",
    },
    {
      key: "log",
      title: "Call logs and summaries.",
      body: "Summary and transcript for every call in dashboard.",
    },
    {
      key: "residency",
      title: "20+ languages.",
      body: "Supported across the United States and Canada.",
    },
  ],
};

export const answeringWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Keep your number.",
  titleAccent: "Answer in minutes.",
  steps: [
    {
      num: "01",
      title: "Point your number at AptaCall.",
      body: `Forward existing number or promote a new US/Canadian number (porting depends on market).`,
    },
    {
      num: "02",
      title: "Train it on your business.",
      body: "Add website and documents to match services, hours, and policies.",
    },
    {
      num: "03",
      title: "Set your handoff rules.",
      body: "Choose when a person steps in (transfer, callback, or email).",
    },
    {
      num: "04",
      title: "Review your calls.",
      body: "Each call logged with a readable summary.",
    },
  ],
  illustrativeExample: {
    label: "Illustrative example · 8:00 AM",
    body: "A law firm partner no longer checks voicemail nightly; intake calls after 6 PM are answered, details are captured, and summaries are waiting at 8 AM.",
  },
};

export const answeringPaths = {
  eyebrow: "Related paths",
  titleBefore: "Pick the page",
  titleAccent: "that fits.",
  lead: "Whether you need night overflow, daytime front-desk coverage, or calendar-first scheduling.",
  cards: [
    {
      title: "After hours",
      body: "Night and weekend overflow with real bookings—never lose evening callers to voicemail.",
      href: `${base}/after-hours-answering-service`,
    },
    {
      title: "Receptionist",
      body: "Daytime front desk coverage across phone, chat, WhatsApp, and email.",
      href: `${base}/ai-receptionist`,
    },
    {
      title: "Booking",
      body: "Calendar-first scheduling for every channel synced to Google Calendar or Microsoft 365.",
      href: `${base}/ai-appointment-booking`,
    },
  ],
};

export const answeringFits = {
  eyebrow: "Where it fits",
  titleBefore: "Built for every busy",
  titleAccent: "inbound phone line.",
  items: [
    {
      title: "Dentists",
      body: "Answer new patient calls and book cleanings when front desk is busy or closed.",
      href: `${base}/for/dentists`,
    },
    {
      title: "Home services",
      body: "Take job calls at night and book the visit.",
      href: `${base}/for/home-services`,
    },
    {
      title: "Law firms",
      body: `Capture intake details for every caller. ${name} gives no legal advice.`,
      href: `${base}/for/law-firms`,
    },
    {
      title: "Clinics",
      body: "Answer scheduling questions and book appointments around the clock.",
      href: `${base}/for/clinics`,
    },
    {
      title: "Property management",
      body: "Log maintenance and leasing calls and route them to your team.",
      href: `${base}/for/property-management`,
    },
    {
      title: "Salons and spas",
      body: "Book services while your team is with clients.",
      href: `${base}/for/salons-spas`,
    },
  ],
};

export const answeringGuides = [
  { label: "After-Hours Answering", href: `${base}/after-hours-answering-service` },
  { label: "Inbound Call Handling", href: `${base}/inbound-call-handling` },
  { label: "AI Receptionist", href: `${base}/ai-receptionist` },
  { label: "AI Customer Service", href: `${base}/ai-customer-service` },
  { label: "Pricing", href: `${base}/pricing` },
];

export const answeringFaq = {
  eyebrow: "FAQs",
  title: "Questions about AI answering service.",
  lead: "Number forwarding, summaries, 20+ languages, and conversation billing.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want a live call demo? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: "Is this a live human answering service?",
      a: "No. Calls are answered by an AI agent trained on your content. When you want a person involved, set rules for transfer, callback or email.",
    },
    {
      q: "Can I keep my current number?",
      a: `Yes. Forward your number to your ${name} number. Porting an existing number depends on your market.`,
    },
    {
      q: "What does my team receive after a call?",
      a: "Each call is logged with a summary you can review, with the transcript available in your dashboard.",
    },
    {
      q: "Which languages does it support?",
      a: `${name} supports 20+ languages in the United States and Canada.`,
    },
    {
      q: "How is it billed?",
      a: "Plans include a set number of conversations per month, with an overage rate after that. Live plans and rates are on the pricing page.",
    },
  ],
};

export const answeringClosing = {
  pill: "Free trial, no credit card required",
  title: "Never send a caller to voicemail again.",
  lead: `Start your free trial and have ${name} answering in minutes.`,
  button: "Start free trial",
  note: {
    before: "Or try ",
    link: "Call Me",
    after: " at the top of the page for a live demo.",
  },
};
