// Copy and structured data for /for/property-management.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const propertyMeta = {
  title: `Property Management Answering Service & AI Receptionist`,
  description: `AI receptionist for property managers and landlords. Logs tenant maintenance requests, routes after-hours emergencies, and books showings 24/7.`,
};

export const propertyLinks = {
  trial: `${base}/pricing`,
  demo: nav.demo.href,
  features: `${base}/features`,
  integrations: `${base}/integrations`,
  pricing: `${base}/pricing`,
};

export const propertyHero = {
  eyebrow: "For property managers & landlords",
  titleBefore: "Property management answering service",
  titleAccent: "and AI receptionist",
  lead: `${name} answers tenant, prospect and owner calls 24/7, logs maintenance requests, routes after-hours emergencies to your on-call staff and books showings into your calendar.`,
  marketLine: "Serving property managers and landlords across the US and Canada.",
  proofLine: "Property managers and landlords keep tenant, prospect and owner calls covered around the clock.",
  checks: [
    "Logs tenant maintenance requests",
    "Routes after-hours emergencies to on-call staff",
    "Books showings into your calendar",
    "Free 15-day trial, no credit card · See live pricing",
  ],
  actions: { trial: "Start free trial", demo: "Book a demo", tryLive: "Try live AI" },
  callMeTitle: "Hear the property answering agent yourself. Enter your number for a live call:",
  incomingBadge: { label: "Incoming call", number: "(512) 555-0142" },
};

export const propertyComparison = {
  eyebrow: "The after-hours problem",
  titleBefore: "Tenants and prospects call",
  titleAccent: "when the office is closed.",
  lead: "Maintenance issues, lockouts and leasing questions do not wait for business hours. An answering service that logs the request and routes the urgent call keeps the portfolio moving.",
  before: {
    tag: "The 6 AM leak",
    title: "Voicemail is not an on-call plan.",
    alt: "Rental building after hours when tenant calls need an answer",
    items: [
      "After-hours maintenance calls sit in a mailbox until the next morning.",
      "Leasing prospects hang up and book a showing with someone else.",
      "Owners leave messages that never reach the right manager.",
      "Staff sort urgency by hand instead of following a rotation.",
    ],
  },
  after: {
    tag: `With ${name}`,
    title: "An AI receptionist that stays on the line.",
    alt: "Friendly receptionist on a headset ready to answer every call",
    items: [
      "Every call, chat, email and WhatsApp message is answered 24/7.",
      "Maintenance requests capture unit, issue, urgency and access details.",
      "Leaks, flooding, no heat and lockouts route to on-call staff.",
      "Showings book into Google Calendar or Outlook.",
    ],
  },
};

export const propertyWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Go live in",
  titleAccent: "under 10 minutes",
  lead: "Three steps to an AI receptionist that answers tenant, prospect and owner calls the way your team already works.",
  steps: [
    {
      num: "01",
      title: "Add your properties",
      body: "Share hours, buildings, pet policy, showing rules and what counts as an emergency. The agent answers from that information.",
    },
    {
      num: "02",
      title: "Answer every channel",
      body: "Forward your existing number and turn on web chat, email and WhatsApp. You keep your number. Porting an existing number depends on your market.",
    },
    {
      num: "03",
      title: "Route and book",
      body: "Maintenance summaries go to email or Teams, urgent calls follow your on-call rotation, and showings land on your calendar.",
    },
  ],
  triagePaths: [
    {
      key: "emergency",
      label: "Emergency Leak / No Heat",
      intake: "Unit #304 · Active ceiling leak · Tenant home with key permission.",
      route: "Flagged Urgent -> Escalates immediately to On-Call Tech #1 via rotation + sends summary.",
    },
    {
      key: "routine",
      label: "Routine Repair",
      intake: "Unit #112 · Kitchen cabinet hinge loose · Access allowed 9 AM–4 PM.",
      route: "Logged calmly -> Summary emailed & posted to property maintenance channel.",
    },
    {
      key: "showing",
      label: "Leasing Showing",
      intake: "Prospect asking about 2BR availability, $45 pet fee policy & parking.",
      route: "Answers from your property sheet -> Books tour into Google Calendar or Outlook.",
    },
  ],
  illustrativeExample: {
    eyebrow: "Property manager · Sunday night leak",
    text: `A resident reports a leak on a Sunday night. ${name} logs the request, marks it urgent per your rules and hands it to the maintenance contact right away.`,
    alt: "Woman on the phone holding a laptop",
    badge: "Sunday leak logged · On-call alerted",
  },
};

export const propertyTeams = {
  eyebrow: "Built for property teams",
  titleBefore: "Coverage for tenants,",
  titleAccent: "prospects and owners.",
  lead: `From a single rental to a multi-property portfolio, ${name} follows the request types and escalation rules you set.`,
  cards: [
    {
      tag: "Maintenance log",
      title: "Tenant maintenance requests",
      body: "Captures unit, issue, urgency and access details, then sends a summary to your team by email or Teams.",
    },
    {
      tag: "Urgent escalation",
      title: "After-hours emergencies",
      body: "Recognizes urgent calls such as water leaks, flooding, no heat and lockouts, and routes them to the on-call technician or manager.",
    },
    {
      tag: "Calendar booking",
      title: "Showings and leasing inquiries",
      body: "Answers questions about availability, pricing and pet policy from your info, and books showings straight into Google Calendar or Outlook.",
    },
    {
      tag: "Owner relations",
      title: "Owner calls",
      body: "Takes messages from property owners and routes them to the right manager.",
    },
    {
      tag: "On-call schedule",
      title: "Routing to on-call staff",
      body: "Follows your rotation and escalation rules so the right person gets the call.",
    },
    {
      tag: "20+ languages",
      title: "Every channel, 20+ languages",
      body: "Phone, website chat, email and WhatsApp in 20+ languages in the US and Canada.",
    },
  ],
};

export const propertyAction = {
  eyebrow: "See it in action",
  titleBefore: "Answering that logs the request",
  titleAccent: "and books the showing.",
  sampleCall: {
    title: "Sample call",
    subtitle: "After-hours water leak triage",
    body: `Hear how ${name} captures unit number & maintenance access permission, and transfers urgent issues to your on-call line.`,
    transcript: [
      { at: "00:02", speaker: name, text: "Harborview Property Management. Are you calling for maintenance, leasing, or an owner inquiry?" },
      { at: "00:08", speaker: "Caller", text: "Hi, I'm in Apartment 3B and water is dripping from the ceiling above my bathroom." },
      { at: "00:15", speaker: name, text: "I'm flagging this as urgent maintenance right away. Is the water actively flowing now, and can our on-call tech enter if needed?" },
      { at: "00:23", speaker: "Caller", text: "Yes, dripping steady and yes, tech has key permission." },
      { at: "00:29", speaker: name, text: "Logged for Unit 3B with access approval. Transferring you to our on-call maintenance line now." },
    ],
  },
  outcomeBubble: {
    caption: "Unit, urgency, and access notes are logged. Your on-call tech has the summary.",
    alt: "Property manager on a call while reviewing site notes",
  },
  chatCard: {
    eyebrow: "Chat Agent",
    subtitle: "Leasing inquiry",
    body: "A prospect asks about availability, pricing and pet policy. Chat answers from the information you provided and books a showing into Google Calendar or Outlook.",
    transcript: [
      { from: "caller", text: "Hi! Do you allow golden retrievers at Oakwood Lofts, and are any 2-bedrooms open Saturday?" },
      { from: "ai", text: "Per our building guide, dogs up to 75 lbs are welcome (pet rent applies; two-pet max). Yes, Unit 408 is open—would Saturday at 11:00 AM work for a showing?" },
      { from: "caller", text: "11 AM works!" },
      { from: "ai", text: "Showing booked for Saturday at 11:00 AM. Calendar invite & building entry instructions sent." },
    ],
  },
};

export const propertyIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Connects to the calendars and tools",
  titleAccent: "your team already uses.",
  lead: `Showings book into Google Calendar or Outlook. Maintenance summaries can go out by email or Teams, with HubSpot, Zoho, Zapier, Jobber, Mindbody, Google Meet and Gmail on the same strip. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}).`,
  note: "Zapier, webhooks and HTTP tools can connect many other systems.",
  moreLabel: "See all integrations",
  moreHref: `${base}/integrations`,
  items: [
    { key: "google-calendar", title: "Google Calendar" },
    { key: "outlook", title: "Outlook" },
    { key: "microsoft-365", title: "Microsoft 365" },
    { key: "hubspot", title: "HubSpot" },
    { key: "zoho-crm", title: "Zoho" },
    { key: "zapier", title: "Zapier" },
    { key: "jobber", title: "Jobber" },
    { key: "mindbody", title: "Mindbody" },
    { key: "google-meet", title: "Google Meet" },
    { key: "gmail", title: "Gmail" },
    { key: "microsoft-teams", title: "Teams" },
  ],
};

export const propertyFaq = {
  eyebrow: "FAQs",
  title: "Questions property managers ask us.",
  lead: "Everything you need before turning on an AI receptionist for property management.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear it first? Use Call Me above or ",
    demoLink: "book a portfolio walkthrough",
    demoAfter: " with our team.",
  },
  items: [
    {
      q: "What is an AI receptionist for property management?",
      a: `An AI receptionist answers your property management calls, chats, emails and WhatsApp messages 24/7. ${name} takes maintenance requests, answers leasing questions, books showings and routes urgent issues to your team.`,
    },
    {
      q: `Is ${name} a property management answering service?`,
      a: `Yes. ${name} works as a 24/7 property management answering service, so tenants, prospects and owners always reach someone, even after hours and on weekends.`,
    },
    {
      q: "How does it handle after-hours emergencies?",
      a: `You define what counts as an emergency, such as leaks, flooding, no heat or lockouts. ${name} flags those calls and routes them to your on-call staff using your escalation rules.`,
    },
    {
      q: "Can it take tenant maintenance requests?",
      a: "Yes. It collects the tenant's name, unit, issue, urgency and access instructions, then sends a summary to your team.",
    },
    {
      q: "Can it book showings and answer leasing inquiries?",
      a: "Yes. It answers common questions from the information you provide and books showings directly into Google Calendar or Outlook.",
    },
    {
      q: "Can it route calls to on-call staff?",
      a: "Yes. Calls can be routed or escalated to the right manager or technician based on your rules and schedule.",
    },
    {
      q: "Does it work with my property management software?",
      a: `${name} connects with Google Calendar, Outlook, Microsoft 365, Gmail, Teams and Zapier. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}). Zapier, webhooks and HTTP tools can connect many other systems.`,
    },
    {
      q: "Can I keep my existing phone number?",
      a: `Yes. You keep your number and forward calls to ${name}. Porting an existing number depends on your market.`,
    },
    {
      q: "How long does setup take?",
      a: "Setup takes under 10 minutes.",
    },
    {
      q: "How much does it cost?",
      a: "Live plan prices are on the pricing page, and every plan starts with a free trial.",
    },
    {
      q: "Can it answer tenants in Spanish and other languages?",
      a: `Yes. ${name} supports 20+ languages in the US and Canada.`,
    },
    {
      q: "Does it work for both small landlords and large portfolios?",
      a: "Yes. It suits independent landlords and small property managers as well as larger management companies with multiple properties and on-call teams.",
    },
  ],
};

export const propertyGuides = [
  { label: "Real Estate Agents", href: `${base}/for/real-estate-agents` },
  { label: "Home Services", href: `${base}/for/home-services` },
  { label: "See plans and pricing", href: `${base}/pricing` },
  { label: "After-hours answering service", href: `${base}/after-hours-answering-service` },
];

export const propertyClosing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "Cover tenant, prospect and owner calls around the clock.",
  lead: "Start an AI receptionist that logs maintenance requests, routes emergencies and books showings. Live plan prices are on the pricing page. Every plan starts with a free trial.",
  button: "Start free trial",
  note: {
    before: "Or ",
    link: "book a demo",
    after: " to test emergency triage and showing booking.",
  },
};
