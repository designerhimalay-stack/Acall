// Copy and structured data for the AI Dispatch page (/ai-dispatch).
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const dispatchMeta = {
  title: `AI Dispatch for Service Teams | ${name}`,
  description: `${name} answers the job call, checks who is available, takes the request and sends the job to that person. Urgent calls go straight to your team.`,
};

export const dispatchLinks = {
  trial: `${base}/pricing`,
  demo: nav.demo.href,
  integrations: `${base}/integrations`,
};

export const dispatchHero = {
  eyebrow: "AI dispatch",
  titleBefore: "AI dispatch that gets",
  titleAccent: "the right person to the job.",
  lead: `Your customer calls with a problem. While they are still on the line, ${name} checks who on your team is available, takes the job details and sends the job to that person. Urgent calls go straight to a human.`,
  marketLine: "Serving service businesses across the United States and Canada.",
  checks: [
    "Checks who is available during the call",
    "Takes the address, the problem and the preferred time",
    "Sends the job to the assigned person through your own systems",
    "Hands urgent calls to your team right away",
    "Free 15-day trial, no credit card",
  ],
  actions: {
    trial: "Start free trial",
    demo: "Book a demo",
    tryLive: "Try live AI",
  },
  callMeTitle: "Hear the dispatch agent yourself. Enter your number for a live call:",
  caption: "What your office sees after the call: the visit booked with the right provider on the schedule.",
};

export const dispatchTriage = {
  eyebrow: "Live dispatch triage",
  titleBefore: "Routine jobs booked.",
  titleAccent: "Urgent calls handed straight to a human.",
  lead: "Toggle between a standard service request and an urgent escalation to see how your rules control the call.",
  modes: [
    {
      id: "routine",
      label: "7:00 AM · Leaking water heater",
      badge: "Standard job dispatch",
      tone: "brand",
      callerQuote: "Hi, our water heater is leaking slowly in the garage—can someone come this morning?",
      collected: [
        { k: "Service needed", v: "Water heater repair" },
        { k: "Address", v: "418 Oak Ridge Dr" },
        { k: "Preferred time", v: "9:30 AM today" },
        { k: "Matched tech", v: "Marcus R. (Water Heater skill)" },
      ],
      action: "Booked 9:30 AM on Marcus's calendar + sent job ticket via webhook + summary sent to office.",
    },
    {
      id: "urgent",
      label: "11:20 PM · Active burst pipe",
      badge: "Urgent escalation rule",
      tone: "alert",
      callerQuote: "Water is spraying out of a pipe under our kitchen sink and won't shut off!",
      collected: [
        { k: "Urgency flag", v: "Matched urgent keyword rule" },
        { k: "Address", v: "902 Pinecrest Ave" },
        { k: "Handoff rule", v: "Immediate transfer to on-call tech" },
        { k: "Fallback", v: "Callback + priority email if unanswered" },
      ],
      action: "Bypassed standard booking queue and transferred live to your on-call team immediately.",
    },
  ],
};

export const dispatchCapabilities = {
  eyebrow: "Dispatch that your office does not have to retype",
  titleBefore: "Every job detail captured",
  titleAccent: "the way your team works.",
  lead: "Checks provider availability live on the call, collects full details, and pushes the job into your own system.",
  items: [
    {
      key: "availability",
      title: "Live availability check.",
      body: "Checks provider schedules, service skills, and calendar busy times while caller waits.",
    },
    {
      key: "qualify",
      title: "Complete job details.",
      body: "Address, problem, preferred time, name, phone, and email, asked the way you want.",
    },
    {
      key: "dispatch",
      title: "Sends the job to the right person.",
      body: "Connects to your job system with custom tools and webhooks.",
    },
    {
      key: "urgent",
      title: "Urgent call hand-off.",
      body: "Transfers call, schedules callback, or emails staff when rules mark a call urgent.",
    },
    {
      key: "log",
      title: "Summary for the office.",
      body: "Every call logged with summary and transcript.",
    },
    {
      key: "hours",
      title: "Nights and weekends.",
      body: "Job calls answered and booked after office closes.",
    },
  ],
};

export const dispatchWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Four steps from ring",
  titleAccent: "to assigned job.",
  steps: [
    {
      num: "01",
      title: "Answer and listen.",
      body: "Picks up, asks what is wrong, and collects address and contact details using your questions.",
    },
    {
      num: "02",
      title: "Check who is available.",
      body: "Uses a tool during the call to check provider skill match and availability.",
    },
    {
      num: "03",
      title: "Take the request.",
      body: "Confirms time with caller and books the visit on that person's calendar.",
    },
    {
      num: "04",
      title: "Send the job.",
      body: "Uses a tool to send the job through your own system and logs a summary for the office.",
    },
  ],
  illustrativeExample: {
    label: "Plumbing company · 7:00 AM",
    body: `A homeowner calls at 7 AM about a leaking water heater; ${name} finds an available water-heater technician, books him for 9:30, sends him the job with the address, and the office manager reads the summary.`,
  },
};

export const dispatchScope = {
  eyebrow: "Team fit",
  titleBefore: "Built around",
  titleAccent: "your team and systems.",
  lead: `${name} connects to your existing job systems through custom tools and webhooks on supported plans. It does not track vehicles or show live GPS locations.`,
  pillars: [
    {
      key: "log",
      title: "Your scripts",
      body: "The agent asks the exact intake questions you specify—never freestyle instructions.",
    },
    {
      key: "dispatch",
      title: "Your systems",
      body: "Send confirmed jobs to your dispatch or field tool via custom HTTP tools and webhooks.",
    },
    {
      key: "shield",
      title: "Clear limits",
      body: "No vehicle tracking, no GPS live maps, no invented advice, no freestyle answers.",
    },
  ],
};

export const dispatchFits = {
  eyebrow: "Where it fits",
  titleBefore: "Dispatch built for",
  titleAccent: "field and on-call teams.",
  items: [
    {
      title: "Home services",
      body: "Plumbing, HVAC and electrical calls become booked visits with the address on the job.",
      href: `${base}/for/home-services`,
    },
    {
      title: "Property management",
      body: "Maintenance requests reach the right person, and urgent ones reach a human fast.",
      href: `${base}/for/property-management`,
    },
    {
      title: "Veterinary clinics",
      body: `Urgent after-hours calls are handed to your team. ${name} gives no medical advice.`,
      href: `${base}/for/veterinary`,
    },
  ],
};

export const dispatchGuides = [
  { label: "After-Hours Answering", href: `${base}/after-hours-answering-service` },
  { label: "AI Appointment Booking", href: `${base}/ai-appointment-booking` },
  { label: "Home Services", href: `${base}/for/home-services` },
  { label: "Property Management", href: `${base}/for/property-management` },
  { label: "Integrations", href: `${base}/integrations` },
];

export const dispatchFaq = {
  eyebrow: "FAQs",
  title: "Questions about AI dispatch.",
  lead: "Skill matching, webhooks, urgent call transfers, and GPS scope.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear the dispatch line? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: "How does AptaCall know who is available?",
      a: "During the call, the agent checks your providers, the services each one handles and their calendar busy times, then offers a time with the right person.",
    },
    {
      q: "How does the job reach the technician or staff member?",
      a: "The agent sends it through your own system using custom tools or webhooks, and books it on that person's calendar. Your office also gets the call summary.",
    },
    {
      q: "What happens with urgent calls?",
      a: "You define what counts as urgent. The agent can transfer the call, schedule a callback or email your staff right away.",
    },
    {
      q: "Does it track vehicles or locations?",
      a: `No. ${name} handles the call, the scheduling and the hand-off. It does not provide GPS or live tracking.`,
    },
    {
      q: "What information does it collect?",
      a: "Usually the service needed, the address, the preferred time and contact details. You decide which questions it asks.",
    },
  ],
};

export const dispatchClosing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "Get the right person to every job.",
  lead: `Put ${name} on your job line and let your office focus on the work.`,
  button: "Start free trial",
  note: {
    before: "Or try ",
    link: "Call Me",
    after: " at the top of the page for a live demo.",
  },
};
