// Copy and structured data for /for/home-services.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const homeServicesMeta = {
  title: `AI Answering Service for Plumbing & HVAC | ${name}`,
  description: `AI answering service for owner-managed plumbing, HVAC, electrical, roofing, and cleaning crews. Answers 24/7, asks your intake questions, and books jobs without guessing prices.`,
};

export const homeServicesLinks = {
  trial: "#start",
  demo: `${nav.demo.href}?ab_demo_page=%2Ffor%2Fhome-services`,
  features: `${base}/features`,
  integrations: `${base}/#integrations`,
  pricing: `${base}/pricing`,
};

export const homeServicesHero = {
  eyebrow: "Plumbing and HVAC",
  titleBefore: "Busy on a job when",
  titleAccent: "the phone rings?",
  lead: `${name} picks up 24/7. It asks what they need, then books an open time on your calendar. For owner-managed plumbing, HVAC, electrical, roofing, and cleaning crews in the US and Canada.`,
  marketLine: "Serving home services businesses across the US and Canada.",
  proofLine: "Owner-managed shops capture after-hours job calls without inventing prices or repairs.",
  checks: [
    "Answers phone, web chat, email, and WhatsApp on supported plans",
    "Books jobs into Google Calendar or Outlook",
    "Only quotes prices or gives repair advice when you allow it",
    "Free 15-day trial, no credit card · See live pricing",
  ],
  actions: {
    hearCall: "Hear it answer a call",
    demo: "Book a demo",
    trial: "Start free trial",
  },
  callMeTitle: "Try how it sounds yourself. Enter your number for a live call:",
  videoLabel: "Illustrative story: a homeowner calling an after-hours dispatch line from indoors",
  videoBadge: "Emergency slot booked · Crew notified",
};

export const homeServicesWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Your shop line, live in",
  titleAccent: "under 10 minutes.",
  lead: "Three steps to an AI agent that answers like a trained dispatcher who knows your services and intake list.",
  steps: [
    {
      num: "01",
      title: "Add your website",
      body: "We read your site and pull in services, hours, and shop details. You check them before anything goes live. A PDF works if you do not have a site.",
    },
    {
      num: "02",
      title: "Set up your phone agent",
      body: "Pick a voice and write what to ask. Forward the number on your truck. Porting an existing number depends on your market.",
    },
    {
      num: "03",
      title: "Connect your calendar",
      body: `Hook up Google Calendar or Outlook, or use the ${name} calendar. The agent offers open times and books the visit with reminders.`,
    },
  ],
  illustrativeExamples: [
    {
      eyebrow: "Illustrative example · HVAC",
      badge: "Roof job undisturbed",
      text: `An HVAC owner is on a roof when a no-heat call comes in. ${name} books the visit with the address and the problem, and the owner finishes the job without picking up.`,
      alt: "Businesswoman on the phone holding a laptop",
    },
    {
      eyebrow: "Illustrative example · Plumbing",
      badge: "Crew texted summary",
      text: `A plumbing dispatcher is between jobs when an emergency leak call comes in. ${name} captures the address and urgency, books the next open slot, and texts your crew the summary.`,
      alt: "Service professional on the phone while reviewing a job",
    },
  ],
};

export const homeServicesTrades = {
  eyebrow: "Built for the trades",
  titleBefore: "Made for crews that",
  titleAccent: "live on the road.",
  lead: "Plumbers, HVAC techs, electricians, roofers, and cleaners. The phone rings while you are on the job.",
  trades: [
    {
      key: "plumbing",
      title: "Plumbing",
      body: "Capture leaks and clogs, ask urgency and address, and book the next open visit.",
      intake: ["Active leak or shutoff needed?", "Street address & zip check", "Preferred arrival window"],
      guardrail: "Won't quote drain or pipe repair prices unless configured by your shop.",
    },
    {
      key: "hvac",
      title: "HVAC",
      body: "Handle no-heat and AC calls after hours and flag urgent jobs to your team.",
      intake: ["System type (heat pump, furnace, AC)", "Commercial vs residential property", "After-hours emergency escalation"],
      guardrail: "Routes no-heat / gas-odor calls to your on-call tech rule immediately.",
    },
    {
      key: "electrical",
      title: "Electrical",
      body: "Run your safety and scope questions before anything hits the schedule.",
      intake: ["Panel, outlet, or EV charger scope", "Safety shutoff check", "Permit/access notes"],
      guardrail: "Declines DIY wiring instructions; dispatches safety alerts per rule.",
    },
    {
      key: "roofing",
      title: "Roofing",
      body: "Book estimates and storm follow-ups from calls and website chat.",
      intake: ["Leak vs storm inspection vs full replacement", "Property address & roof story count", "Insurance claim timing"],
      guardrail: "Books estimator inspection without estimating materials on the phone.",
    },
    {
      key: "cleaning",
      title: "Cleaning",
      body: "Confirm service type, square footage rules, and booking windows you set.",
      intake: ["Deep clean vs recurring standard", "Bed/bath count & square footage", "Gate code or pet notes"],
      guardrail: "Applies only your approved service tiers and arrival windows.",
    },
    {
      key: "channel",
      title: "Every channel",
      body: "Phone, web chat, email, SMS, and WhatsApp on plans that list it.",
      intake: ["Truck phone line forwarding", "Website chat widget intake", "SMS/WhatsApp follow-up triggers"],
      guardrail: "Consistent calendar & intake questions across every channel.",
    },
  ],
};

export const homeServicesAction = {
  eyebrow: "See it in action",
  titleBefore: "Answering that books the job,",
  titleAccent: "without guessing a price.",
  sampleCall: {
    title: "Sample call",
    subtitle: "No-heat dispatch flow",
    body: `Hear how ${name} handles an after-hours no-heat call, captures the street address, and locks an open slot without guessing repair pricing.`,
    transcript: [
      { at: "00:02", speaker: name, text: "Peak Mechanical, how can I help with your heating or plumbing today?" },
      { at: "00:08", speaker: "Caller", text: "Our furnace stopped blowing warm air tonight. What does a service call cost?" },
      { at: "00:15", speaker: name, text: "I don't guess repair pricing over the phone—our tech confirms exact pricing on-site after inspecting the unit. Let's get your address and lock our first morning window." },
      { at: "00:24", speaker: "Caller", text: "784 Oakcrest Ave. 8 AM works." },
      { at: "00:30", speaker: name, text: "Booked for 8:00 AM tomorrow. Your crew summary has already been dispatched." },
    ],
  },
  outcomeBubble: {
    caption: "The address and booked time are on your calendar by morning, not lost to the shop that called back first.",
    alt: "Technician on the phone at a job site",
  },
  chatCard: {
    eyebrow: "Chat Agent",
    subtitle: "Company website",
    body: "A visitor asks about a water heater install. Chat runs your intake questions and books an open slot on the calendar.",
    transcript: [
      { from: "caller", text: "Hi, our 50-gallon water heater is leaking from the bottom. Do you install replacements?" },
      { from: "ai", text: "Yes, we replace standard tank and tankless water heaters. Is the shutoff valve closed, and what street address are you located at?" },
      { from: "caller", text: "Valve is off. 214 Cedar St." },
      { from: "ai", text: "Thanks—214 Cedar is in our service area. Would tomorrow at 9:30 AM work for an on-site install estimate?" },
    ],
  },
};

export const homeServicesIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Plugs into the calendars and tools",
  titleAccent: "home services crews already use.",
  lead: `Jobs book into Google or Outlook, with HubSpot or Zoho when you track leads and recalls in CRM. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}).`,
  note: `Calendar sync on ${name} plans; Jobber, Zapier, webhooks, and custom HTTP tools cover many field-service stacks.`,
  moreLabel: "See all integrations",
  moreHref: `${base}/integrations`,
  items: [
    { key: "google-calendar", title: "Google Calendar" },
    { key: "outlook", title: "Outlook / Exchange" },
    { key: "google-meet", title: "Google Meet" },
    { key: "gmail", title: "Gmail" },
    { key: "microsoft-teams", title: "Microsoft Teams" },
    { key: "hubspot", title: "HubSpot" },
    { key: "zoho-crm", title: "Zoho CRM" },
    { key: "jobber", title: "Jobber" },
    { key: "zapier", title: "Zapier" },
  ],
};

export const homeServicesScenarios = {
  eyebrow: "Illustrative scenarios",
  titleBefore: "What owner-managed shops",
  titleAccent: "use it for.",
  items: [
    {
      quote: "After-hours no-heat calls used to go to voicemail. Now they book overnight and they do not lose them.",
      meta: "HVAC company · answering service for HVAC",
    },
    {
      quote: "It asks the right questions before anything hits their schedule. Huge help on emergency plumbing nights.",
      meta: "Plumbing company · plumbing answering service",
    },
    {
      quote: "Teams finally have a home services answering service that books into their calendar, not just takes messages.",
      meta: "Multi-trade contractor · after hours HVAC coverage",
    },
  ],
};

export const homeServicesFaq = {
  eyebrow: "FAQs",
  title: "Questions owners ask.",
  lead: "Everything you need before turning on an AI receptionist for your shop.",
  help: {
    title: "Still have questions?",
    body: "Talk with us about your callers and your schedule.",
    demoBefore: "Want to hear it first? Use Call Me above or ",
    demoLink: "book a shop walkthrough",
    demoAfter: " with our team.",
  },
  items: [
    {
      q: `What does ${name} do for a plumbing or HVAC company?`,
      a: "It answers the phone and the chat on your site, asks the questions you wrote, and books an open time on Google Calendar or Outlook.",
    },
    {
      q: "Does the free trial require a credit card?",
      a: "No. The trial does not require a credit card. Start it from the signup page whenever you want.",
    },
    {
      q: "Will it quote a price or give repair advice?",
      a: "Only if you tell it to. It will not guess a price or a repair.",
    },
    {
      q: "Can I keep my phone number?",
      a: `Yes. The number on your truck stays yours. ${name} supports call forwarding. Porting an existing number depends on your market.`,
    },
    {
      q: "Does it work with Jobber?",
      a: `Jobber can sync your jobs. The booking itself goes on Google Calendar, Outlook, or the ${name} calendar.`,
    },
    {
      q: "How much does it cost?",
      a: "Plans are priced by included conversations, with live prices on the pricing page. Each one includes a free trial. No credit card to start.",
    },
  ],
};

export const homeServicesGuides = {
  links: [
    { label: "AI receptionist for plumbers", href: `${base}/blogs/ai-receptionist-for-plumbers-home-service-businesses` },
    { label: "After-hours call answering", href: `${base}/blogs/emergency-call-answering-service-triage-urgent-calls` },
    { label: "AI Dispatch", href: `${base}/ai-dispatch` },
    { label: "Property Management", href: `${base}/for/property-management` },
    { label: "Outbound AI calling sequences", href: `${base}/features` },
    { label: "See plans and pricing", href: `${base}/pricing` },
  ],
  outboundNoteBefore: "Follow up automatically with ",
  outboundNoteLink: "outbound AI calling sequences",
  outboundNoteMiddle: " (paid add-on on plans with voice; not on trial). WhatsApp is available on plans that list it on the ",
  outboundNotePricing: "pricing page",
  outboundNoteAfter: ".",
};

export const homeServicesClosing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "The next call can land on your calendar.",
  lead: `Book a demo, or start the free trial. Owner-managed shops use ${name} to answer after-hours job calls and book visits around the clock.`,
  button: "Start free trial",
  note: {
    before: "Or ",
    link: "book a demo",
    after: " to hear dispatcher intake on a live line.",
  },
};
