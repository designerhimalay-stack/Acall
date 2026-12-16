// Copy and structured data for /for/financial-advisors.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const financialMeta = {
  title: `AI Receptionist for Financial Advisors | ${name}`,
  description: `Answering service and AI receptionist for financial advisors. Screens prospects, books discovery meetings 24/7, and routes advice questions safely. Free trial, no credit card.`,
};

export const financialLinks = {
  trial: `${base}/pricing`,
  demo: nav.demo.href,
  features: `${base}/features`,
  integrations: `${base}/integrations`,
  pricing: `${base}/pricing`,
};

export const financialHero = {
  eyebrow: "For financial advisors & advisory firms",
  titleBefore: "Financial advisor answering service",
  titleAccent: "and AI receptionist",
  lead: `${name} answers after-hours and overflow calls for financial advisory practices in the US and Canada. It screens prospects against your criteria, books discovery meetings into your calendar, and routes advice questions to the right advisor instead of leaving a voicemail.`,
  marketLine: "Serving RIAs, planners and wealth managers across the US and Canada.",
  checks: [
    "Advisory firm answering after hours",
    "Screens prospects by your fit rules",
    "Books discovery meetings into your calendar",
    "Free 15-day trial, no credit card · See live pricing",
  ],
  actions: { trial: "Start free trial", demo: "Book a demo", tryLive: "Try live AI" },
  callMeTitle: "Hear the prospect-screening agent yourself. Enter your number for a live call:",
  incomingBadge: { label: "Incoming call", number: "(512) 555-0142" },
};

export const financialDirectAnswer = {
  badge: "Direct answer · Compliance-ready intake",
  text: `${name} answers calls and website chats for financial advisors 24/7, books client meetings into the calendar, passes advice questions to the advisors, and can be set up to decline advice questions. It supports 20+ languages in the US and Canada, with a free trial and live plan prices on the pricing page.`,
};

export const financialComparison = {
  eyebrow: "The prospect problem",
  titleBefore: "Your best prospects call once.",
  titleAccent: "Then they move on.",
  lead: "Referrals and website visitors are evaluating more than one advisor. A missed call or a week of scheduling emails is all it takes to lose a relationship worth years of fees.",
  before: {
    tag: "During a client meeting",
    title: "You can't interrupt a client to answer a prospect.",
    alt: "Advisor unable to take a call while meeting a client",
    items: [
      "Prospect calls go to voicemail while you're in a planning session or review.",
      "Referrals reach out after market close and never hear back.",
      "You spend hours screening leads who don't meet your minimum.",
      "Booking a discovery call takes a week of back and forth emails.",
    ],
  },
  after: {
    tag: `With ${name}`,
    title: "A front desk that screens like you would.",
    alt: "Advisor and client reviewing documents together",
    items: [
      "Every prospect call and chat is answered live, professionally, 24/7.",
      "The AI asks your qualifying questions before anything reaches your calendar.",
      "Only fit prospects are booked as discovery meetings; others are routed politely.",
      `${name} passes advice questions to your advisors and books the meeting, and it can be set up to decline advice questions.`,
    ],
  },
};

export const financialWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Appointment setting for",
  titleAccent: "financial advisors",
  lead: "Three steps to an AI agent that screens prospects and books meetings around the clock, and passes advice questions to your advisors.",
  steps: [
    {
      num: "01",
      title: "Train on your firm",
      body: "Connect your website, we crawl up to your plan page cap (see pricing), plus your services, fee model, FAQs, and minimums. The AI learns your offering and ideal client.",
    },
    {
      num: "02",
      title: "Answer calls & chats",
      body: "Embed a branded chat widget and forward your existing number so prospects reach your AI agent instantly. You keep your number.",
    },
    {
      num: "03",
      title: "Screen & book meetings",
      body: "The agent asks your questions, assets, goals, timeline, minimums, checks availability, and books discovery meetings with the right advisor.",
    },
  ],
  illustrativeExample: {
    eyebrow: "Advisory practice · Between meetings",
    text: `A prospect calls between meetings. ${name} collects what they need help with and books an intro call, so the advisor's first conversation is useful.`,
    alt: "Small team meeting around laptops in an office",
    tags: ["Goals & assets captured", "Intro call booked"],
  },
  fitRules: [
    {
      key: "qualified",
      label: "$750k Rollover · Discovery Call",
      callerIntent: "Leaving employer next month, wants 401(k) rollover & retirement plan review.",
      aiDecision: "Meets firm minimum -> Books 30-min discovery call with Senior CFP.",
      guardrail: "Zero investment advice given; collects goals & timeline only.",
    },
    {
      key: "advice",
      label: "Specific Stock / Tax Question",
      callerIntent: "Should I sell concentrated RSUs before quarter-end to lower my tax hit?",
      aiDecision: "Declines advice per RIA policy & routes question to advisor before discovery.",
      guardrail: "Approved script: passes advice questions to licensed advisors cleanly.",
    },
    {
      key: "existing",
      label: "Existing Client · Urgent Wire Request",
      callerIntent: "Existing client needing distribution confirmation before 3 PM cutoff.",
      aiDecision: "Recognizes client service request -> Captures brief & transfers to operations team.",
      guardrail: "Prioritizes active client operations over prospecting queue.",
    },
  ],
};

export const financialAudience = {
  eyebrow: "Who it's for",
  titleBefore: "Built for every",
  titleAccent: "kind of advisor.",
  lead: `Solo advisor or multi-advisor firm, ${name} learns your services and ideal-client criteria so every prospect gets a professional, relevant response.`,
  items: [
    { title: "Wealth Management", body: "Portfolio & investment management prospects, screened by assets." },
    { title: "Financial Planning", body: "Comprehensive & goal-based planning discovery meetings." },
    { title: "Retirement Planning", body: "401(k), IRA, and income strategy intake and scheduling." },
    { title: "RIA Firms", body: "Registered investment advisors with multiple advisors." },
    { title: "Tax & Estate", body: "Tax strategy, trusts, and wealth-transfer prospects." },
    { title: "Solo Practices", body: "Independent advisors who can't answer between meetings." },
  ],
};

export const financialAction = {
  eyebrow: "See it in action",
  titleBefore: "Prospect screening that books discovery.",
  titleAccent: "Without scripted fluff.",
  sampleCall: {
    title: "Sample call",
    subtitle: "Compliance-safe screening",
    body: `Hear how ${name} qualifies retirement & rollover inquiries, declines financial advice cleanly, and books discovery calls onto your calendar.`,
    transcript: [
      { at: "00:02", speaker: name, text: "Harbor Wealth Partners. Are you calling as an existing client or looking to schedule an introductory planning conversation?" },
      { at: "00:09", speaker: "Caller", text: "A colleague referred me. I have an old 401(k) and want advice on what funds to buy right now." },
      { at: "00:16", speaker: name, text: "I don't provide investment recommendations on the phone—our advisors review your portfolio directly during discovery. What rough asset range and timeline are you planning around?" },
      { at: "00:24", speaker: "Caller", text: "Around $800K, hoping to organize everything before year-end." },
      { at: "00:31", speaker: name, text: "Thursday at 11:00 AM is available with David Morales, CFP. I'll send the calendar invite and intro brief now." },
    ],
  },
  outcomeBubble: {
    caption: "A qualified prospect, screened against your minimum, sits down for a discovery meeting instead of slipping to another advisor.",
    alt: "Advisor reviewing a financial plan with a qualified client",
  },
  chatCard: {
    eyebrow: "Chat Agent",
    subtitle: "Advisory firm website",
    body: `A visitor researching advisors lands on your site on a Sunday evening. The ${name} chat agent answers questions about your approach, confirms they meet your minimum, and books a discovery call on the spot, and passes advice questions to your advisors.`,
    transcript: [
      { from: "caller", text: "Do you work with families on fee-only retirement planning? Can you tell me if I should do a Roth conversion?" },
      { from: "ai", text: "Yes—we are a fee-only RIA serving households in retirement transition. For specific Roth conversion guidance, our planners walk through your tax return live rather than giving general advice here. Would you like to book a 30-min intro call?" },
      { from: "caller", text: "Yes please, Tuesday afternoon works." },
      { from: "ai", text: "Booked for Tuesday at 2:30 PM with Sarah Patel, CFP. Your questions have been attached for the advisor." },
    ],
  },
};

export const financialIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Plugs into the calendars and CRMs",
  titleAccent: "advisors already use.",
  lead: `Discovery meetings book into Google or Outlook; HubSpot or Zoho keep prospects organized. HubSpot and Zoho CRM integrations are available (one-way sync from ${name}).`,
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

export const financialScenarios = {
  eyebrow: "Use cases",
  titleBefore: "How advisors",
  titleAccent: `use ${name}.`,
  items: [
    {
      quote: "It screens prospects against their minimums before they ever hit their calendar. My discovery meetings are now almost all qualified-fit prospects.",
      meta: "wealth advisory firm · AUM / fit screening",
    },
    {
      quote: "Referrals used to call during client meetings and hit voicemail. Now they get a warm, professional response and a booked meeting every time.",
      meta: "financial planning firm · referral intake",
    },
    {
      quote: `A solo RIA between meetings: ${name} covers the front desk, passes advice questions to the advisor, and books the meeting.`,
      meta: "solo RIA · compliance-safe reception",
    },
  ],
};

export const financialFaq = {
  eyebrow: "FAQs",
  title: "Questions advisors ask us.",
  lead: "Everything you need to know before turning on AI reception.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear it first? Use Call Me above or ",
    demoLink: "book a firm walkthrough",
    demoAfter: " with our team.",
  },
  items: [
    {
      q: "What is an AI receptionist for financial advisors?",
      a: `${name} is an AI receptionist and answering service for financial advisors in the US and Canada. It answers calls and chats 24/7, screens prospects, and books discovery meetings into Google Calendar or Outlook, with HubSpot or Zoho CRM (one-way sync from ${name}). ${name} passes advice questions to your advisors and books the meeting, and it can be set up to decline advice questions. Start with a free trial and no credit card. Live plan prices are on the pricing page.`,
    },
    {
      q: `Is ${name} a financial advisor answering service?`,
      a: "Yes. It answers calls and chats for your firm 24/7, including while you are with clients, then screens the prospect and books a discovery meeting instead of sending them to voicemail.",
    },
    {
      q: "How much does it cost? Is there a free trial?",
      a: "Plans are priced by included conversations a month, with a per-conversation overage rate on paid plans. See live plans and prices on the pricing page. Start with a free trial, no credit card required.",
    },
    {
      q: "Do you serve financial advisors in the US and Canada?",
      a: `Yes. ${name} is built for financial advisors and advisory firms across the United States and Canada.`,
    },
    {
      q: "Will it give financial or investment advice?",
      a: "It passes advice questions to your advisors and books the meeting, and it can be set up to decline advice questions.",
    },
    {
      q: "Can it screen prospects by assets or fit before booking?",
      a: "Yes. The agent asks your qualifying questions, investable assets, goals, timeline, location, or whether they meet your minimum, and books discovery meetings for qualified prospects while routing others per your rules.",
    },
    {
      q: "How does it handle sensitive client information?",
      a: `${name} captures intake details securely and routes them to your team. We take data security seriously and build with regulated industries in mind. For specific compliance, recordkeeping, or privacy requirements, contact us and we'll outline the current safeguards.`,
    },
    {
      q: "Can it answer calls and chats after hours?",
      a: "Yes. The AI answers your phone and website chat 24/7, evenings and weekends included, so a prospect who reaches out after market close gets an instant response and a booked meeting instead of a voicemail.",
    },
    {
      q: "Can it book meetings into my existing calendar?",
      a: `Yes. ${name} integrates with Google Calendar and Outlook, shows your real-time availability, and books discovery meetings and reviews directly into your calendar with reminders to reduce no-shows.`,
    },
    {
      q: "How long does it take to set up?",
      a: "Setup is quick: connect your site, services and calendar, then forward your number.",
    },
    {
      q: "Does it work with HubSpot or Zoho?",
      a: `Yes. HubSpot and Zoho CRM integrations are available (one-way sync from ${name}). Other tools connect through Zapier.`,
    },
    {
      q: "Can it handle existing client calls, not just prospects?",
      a: "Yes. It recognizes service requests, collects the details, and routes urgent client calls to your team using your rules.",
    },
    {
      q: "Can it follow up on website inquiries and referrals?",
      a: "Yes. It can reach back to new inquiries quickly and book the discovery meeting so referrals do not go cold.",
    },
  ],
};

export const financialGuides = [
  { label: "AI Answering Service for Financial Advisors", href: `${base}/blogs/ai-answering-service-for-financial-advisors` },
  { label: "Voice AI Receptionist Business Guide 2026", href: `${base}/blogs/voice-ai-receptionist-business-guide-2026` },
  { label: "AI Receptionist vs Human Receptionist: Small Business Savings", href: `${base}/blogs/ai-receptionist-service-vs-human-receptionist-small-business-savings-2026` },
  { label: "Insurance Agents", href: `${base}/for/insurance-agents` },
  { label: "Law Firms", href: `${base}/for/law-firms` },
  { label: "See plans and pricing", href: `${base}/pricing` },
];

export const financialClosing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "Stop losing prospects to voicemail.",
  lead: `Join financial advisors using ${name} as their AI receptionist to catch every prospect and book discovery meetings around the clock.`,
  button: "Start free trial",
  note: {
    before: "Or ",
    link: "book a demo",
    after: " to review compliance-safe prospect screening.",
  },
};
