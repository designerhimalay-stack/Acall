// Copy and structured data for /for/insurance-agents.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const insuranceMeta = {
  title: `Insurance Answering Service & AI Receptionist | ${name}`,
  description: `AI receptionist and answering service for insurance agents. Qualifies prospects, books quote appointments 24/7, and routes coverage questions to licensed agents.`,
};

export const insuranceLinks = {
  trial: `${base}/pricing`,
  demo: nav.demo.href,
  features: `${base}/features`,
  integrations: `${base}/integrations`,
  pricing: `${base}/pricing`,
};

export const insuranceHero = {
  eyebrow: "For insurance agents & agencies",
  titleBefore: "Insurance answering service and",
  titleAccent: "AI receptionist for agents",
  lead: `${name} answers quote requests, policy questions and claims intake for insurance agencies in the US and Canada. It qualifies the caller, books a time with an agent, and routes claims or complex policy questions to your team instead of a full mailbox.`,
  marketLine: "Serving independent agencies and brokers across the US and Canada.",
  checks: [
    "Insurance agency answering after hours",
    "Qualifies leads from your rules",
    "Books quote appointments into your calendar",
    "Free 15-day trial · See live pricing",
  ],
  actions: { trial: "Start free trial", demo: "Book a demo", tryLive: "Try live AI" },
  callMeTitle: "Hear the lead-qualifying agent yourself. Enter your number for a live call:",
  incomingBadge: { label: "Incoming call", number: "(512) 555-0142" },
};

export const insuranceDirectAnswer = {
  badge: "Direct answer · Licensed-agent handoff",
  text: `${name} answers calls and website chats for insurance agents 24/7, books client meetings into the calendar, and passes coverage questions to licensed agents. It won't try to replace your licensed agents or give advice itself. It supports 20+ languages in the US and Canada, with a free trial and live plan prices on the pricing page.`,
};

export const insuranceComparison = {
  eyebrow: "The speed-to-quote problem",
  titleBefore: "Prospects shopping for coverage",
  titleAccent: "don't wait on hold.",
  lead: "They request quotes from three agents at once and bind with the one who answers first and makes it easy. Miss the call and you've handed the policy to a competitor.",
  before: {
    tag: `Without ${name}`,
    title: "Prospects call the next agent when you don't pick up.",
    alt: "A prospect comparing insurance quotes on a laptop",
    items: [
      "After-hours and weekend leads go straight to voicemail.",
      "You quote tire-kickers who were never going to bind.",
      "Renewals and policy reviews slip because no one follows up.",
      "Website visitors leave without requesting a quote.",
    ],
  },
  after: {
    tag: `With ${name}`,
    title: "Every prospect is answered live and booked for a quote.",
    alt: "Insurance agent answering and booking a quote appointment",
    items: [
      "After-hours and weekend leads get an instant response.",
      "Leads are qualified by line and intent before you quote.",
      "Renewal and policy-review reminders go out automatically.",
      "The chat agent engages visitors and books quotes 24/7.",
    ],
  },
};

export const insuranceWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Booking quotes",
  titleAccent: "in minutes.",
  lead: "Three steps to an AI agent that qualifies leads and books quote appointments around the clock.",
  steps: [
    {
      num: "01",
      title: "Train on your agency",
      body: "Connect your website, we crawl up to your plan page cap (see pricing), plus the lines you write, carriers, FAQs, and qualifying questions. The AI learns your coverage and service area.",
    },
    {
      num: "02",
      title: "Answer every prospect",
      body: "Embed a branded chat widget and forward your existing number so prospects reach your AI agent instantly. You keep your number. Porting an existing number depends on your market.",
    },
    {
      num: "03",
      title: "Qualify & book quotes",
      body: "The agent asks your questions, line, coverage, current carrier, timeline, checks availability, and books quote calls or reviews with the right agent.",
    },
  ],
  quoteLines: [
    {
      key: "auto",
      label: "Auto Quote",
      asks: ["Drivers & vehicle year/make", "Current carrier & expiration date", "Requested start window"],
      handoff: "Books 20-min auto quote call; never quotes rates or coverage limits.",
    },
    {
      key: "home",
      label: "Home & Property",
      asks: ["Property ZIP, year built & closing date", "Bundle interest with auto/umbrella", "Preferred agent consult time"],
      handoff: "Schedules licensed property producer; syncs summary via webhook/CRM.",
    },
    {
      key: "commercial",
      label: "Commercial BOP / GL",
      asks: ["Entity type & payroll/revenue band", "Target coverage (GL, WC, BOP)", "Renewal cutoff date"],
      handoff: "Routes commercial brief to senior commercial producer calendar.",
    },
    {
      key: "claims",
      label: "After-Hours Claim",
      asks: ["Caller name, policy ID & incident summary", "Urgent safety or drivable status", "Best callback number"],
      handoff: "Routes urgent claim calls per your escalation rules; zero coverage rulings.",
    },
  ],
  illustrativeExample: {
    eyebrow: "Insurance agency · Sunday quote",
    text: `A driver calls for a quote on Sunday. ${name} gathers the coverage details and books a quote call for Monday.`,
    alt: "Front desk receptionist helping a visitor at the counter",
    badge: "Sunday quote request -> Monday 9:30 AM call",
  },
};

export const insuranceAudience = {
  eyebrow: "Who it's for",
  titleBefore: "Built for every",
  titleAccent: "line you write.",
  lead: `Independent agent or multi-line agency, ${name} learns the lines you write so every prospect gets a fast, relevant response.`,
  lines: [
    { title: "Auto Insurance", body: "Personal & commercial auto quotes, qualified and booked.", tag: "Personal & Commercial" },
    { title: "Home & Property", body: "Homeowners, renters, and flood inquiries 24/7.", tag: "Closing timelines" },
    { title: "Life Insurance", body: "Term, whole, and final-expense lead qualification.", tag: "Needs intake" },
    { title: "Health & Medicare", body: "Individual, family, and Medicare review appointments.", tag: "Enrollment windows" },
    { title: "Commercial Lines", body: "BOP, GL, and workers' comp triage and booking.", tag: "Commercial producer" },
    { title: "Specialty & Group", body: "Umbrella, benefits, and group coverage inquiries.", tag: "Specialty intake" },
  ],
};

export const insuranceAction = {
  eyebrow: "See it in action",
  titleBefore: "Quote follow-up that books the appointment.",
  titleAccent: "Before the next agency calls.",
  sampleCall: {
    title: "Sample call",
    subtitle: "Sunday auto & home quote",
    body: `Hear how ${name} gathers policy line & closing timeline, hands licensed coverage questions off, and books a quote call for Monday.`,
    transcript: [
      { at: "00:02", speaker: name, text: "Peakview Insurance Agency. Are you looking for a new quote or checking an existing policy?" },
      { at: "00:08", speaker: "Caller", text: "Buying a house next month and want to quote homeowners and bundle two cars." },
      { at: "00:15", speaker: name, text: "Congrats on the home! A licensed agent prepares exact carrier quotes for you. Which ZIP code is the home in, and when is your closing date?" },
      { at: "00:23", speaker: "Caller", text: "ZIP 78704, closing is the 18th." },
      { at: "00:29", speaker: name, text: "Monday at 10:00 AM is open with our personal lines producer. Calendar invite sent." },
    ],
  },
  outcomeBubble: {
    caption: "The quote call is booked after hours, and the policy is bound with you, not the next agent on their list.",
    alt: "New client signing a policy after an after-hours quote",
  },
  chatCard: {
    eyebrow: "Chat Agent",
    subtitle: "Agency website",
    body: `A visitor comparing rates lands on your site late at night. The ${name} chat agent qualifies the line and timeline, answers general coverage questions, and books a quote appointment on the spot.`,
    transcript: [
      { from: "caller", text: "Do you write general liability and workers' comp for a 6-person electrical contractor?" },
      { from: "ai", text: "Yes—our commercial lines team quotes GL, workers' comp, and commercial auto for trades. When does your current policy renew?" },
      { from: "caller", text: "In three weeks." },
      { from: "ai", text: "Tomorrow at 1:30 PM is open with our commercial specialist. I can book that and pass your trade details ahead." },
    ],
  },
};

export const insuranceIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Plugs into the calendars and CRMs",
  titleAccent: "agencies already use.",
  lead: `Quote calls book into Google or Outlook; HubSpot or Zoho keep every lead organized. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}).`,
  note: "Need something custom? Webhooks and HTTP tools cover many practice-management systems.",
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
  ],
};

export const insuranceScenarios = {
  eyebrow: "Use cases",
  titleBefore: "How agencies",
  titleAccent: `use ${name}.`,
  items: [
    {
      quote: "Prospects used to call us and two competitors. Now they answer first every time and book the quote, their bind rate on new leads jumped.",
      meta: "independent agency · speed-to-quote",
    },
    {
      quote: "It qualifies by line and intent before booking, so they stopped wasting time quoting people who were never going to buy.",
      meta: "multi-line agency · line-of-business screening",
    },
    {
      quote: "The renewal reminders alone paid for it. Clients book reviews on their own and their retention is up.",
      meta: "independent agent · renewal booking",
    },
  ],
};

export const insuranceFaq = {
  eyebrow: "FAQs",
  title: "Questions agents ask us.",
  lead: "Everything you need to know before turning on AI reception.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear it first? Use Call Me above or ",
    demoLink: "book an agency demo",
    demoAfter: " with our team.",
  },
  items: [
    {
      q: "What is an AI receptionist for insurance agents?",
      a: `${name} is an AI receptionist and answering service for insurance agents in the US and Canada. It answers calls and chats 24/7, asks which coverage the caller needs, and books quote appointments into Google Calendar or Outlook, with HubSpot or Zoho CRM on supported plans (one-way sync from ${name}). ${name} won't try to replace your licensed agents or give advice itself; it passes insurance coverage questions to a licensed agent and books the meeting. Start with a free trial and no credit card. Live plan prices are on the pricing page.`,
    },
    {
      q: `Is ${name} an insurance answering service for agencies?`,
      a: "Yes. It answers calls and chats for your agency, including after hours, then qualifies the prospect and books a quote appointment instead of sending them to voicemail.",
    },
    {
      q: "How much does it cost? Is there a free trial?",
      a: "Plans are priced by included conversations a month, with a per-conversation overage rate on paid plans. See live plans and prices on the pricing page. Start with a free trial, no credit card required.",
    },
    {
      q: "Do you serve insurance agents in the US and Canada?",
      a: `Yes. ${name} is built for insurance agents and agencies across the United States and Canada.`,
    },
    {
      q: "Can it qualify leads before booking a quote appointment?",
      a: "Yes. The agent asks your qualifying questions, line of insurance, coverage needed, location, current carrier, timeline, and books quote or review appointments for qualified leads while routing others per your rules.",
    },
    {
      q: "Can it answer calls and chats after hours?",
      a: "Yes. The AI answers your phone and website chat 24/7, evenings and weekends included, so a prospect who reaches out at 9 PM gets an instant response and a booked appointment instead of calling the next agent on their list.",
    },
    {
      q: "Can it handle multiple lines of insurance?",
      a: "Yes. Auto, home, life, health, commercial. The agent learns the lines you write and the questions for each, so it can triage callers and book the right kind of appointment for any product you offer.",
    },
    {
      q: "Will it give insurance quotes or advice?",
      a: `No. The agent answers general questions about your agency and the coverage you offer, qualifies leads, and books appointments. ${name} won't try to replace your licensed agents or give advice itself; it passes insurance coverage questions to a licensed agent and books the meeting.`,
    },
    {
      q: "Can it book appointments into my calendar?",
      a: `Yes. ${name} integrates with Google Calendar and Outlook, shows your real-time availability, and books quote calls and policy reviews directly into your calendar with reminders to reduce no-shows.`,
    },
    {
      q: "How long does it take to set up?",
      a: "Most insurance agencies are live in under 10 minutes after connecting your site, services and calendar.",
    },
    {
      q: "Does it work with HubSpot or Zoho?",
      a: `Yes. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}). Other tools connect through Zapier.`,
    },
    {
      q: "Can it answer after-hours claims and service calls?",
      a: "It answers, collects the details, and routes urgent claims calls to your team using your rules. It never makes coverage decisions.",
    },
    {
      q: "Can it follow up on quote requests?",
      a: "Yes. It can reach back to new quote requests and book the appointment so leads do not go to the agent who answers first.",
    },
  ],
};

export const insuranceGuides = [
  { label: "AI Agents for Insurance: Conversational AI Closes Leads", href: `${base}/blogs/ai-agents-for-insurance-conversational-ai-closes-leads-2026` },
  { label: "7 Best Answering Services for Insurance Agents in 2026", href: `${base}/blogs/insurance-answering-services` },
  { label: "AI Receptionist vs Answering Service vs IVR", href: `${base}/blogs/ai-receptionist-vs-answering-service-vs-ivr` },
  { label: "Financial Advisors", href: `${base}/for/financial-advisors` },
  { label: "Real Estate Agents", href: `${base}/for/real-estate-agents` },
  { label: "See plans and pricing", href: `${base}/pricing` },
];

export const insuranceClosing = {
  pill: "Free trial, no credit card required",
  title: "Be the agent who answers first.",
  lead: `Join insurance agents using ${name} as their AI receptionist to catch every lead and book quote appointments around the clock.`,
  button: "Start free trial",
  note: {
    before: "Or ",
    link: "book a demo",
    after: " with our team to walk through multi-line screening.",
  },
};
