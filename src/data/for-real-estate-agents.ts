// Copy and structured data for /for/real-estate-agents.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const realEstateMeta = {
  title: `Real Estate Answering Service & AI Receptionist | ${name}`,
  description: `AI receptionist and answering service for real estate agents. Answers calls and chats in seconds, qualifies buyers and sellers, and books showings 24/7.`,
};

export const realEstateLinks = {
  trial: "#start",
  demo: nav.demo.href,
  features: `${base}/features`,
  integrations: `${base}/#integrations`,
  pricing: `${base}/pricing`,
  crmGuide: `${base}/knowledge-base`,
};

export const realEstateHero = {
  eyebrow: "For real estate agents & brokers",
  titleBefore: "AI receptionist for",
  titleAccent: "real estate agents",
  lead: `${name} is an AI receptionist and answering service for real estate agents in the US and Canada. It answers every call and web inquiry in seconds, qualifies buyers and sellers, and books showings, 24/7, even when you’re at a closing.`,
  pricingNote: `${name} plans include a set number of conversations a month, with live prices on the pricing page and a free trial (prices as of Nov 2026).`,
  marketLine: "Serving service businesses across the United States and Canada.",
  proofLine: "Agents respond to buyer and seller leads in under a minute, even during showings and closings.",
  checks: [
    "Instant lead response after hours",
    "Qualifies buyers & sellers your way",
    "Books showings into your calendar",
    "Free 15-day trial, no credit card · See live pricing",
  ],
  actions: { trial: "Start free trial", demo: "Book a demo", tryLive: "Try live AI" },
  callMeTitle: "Hear the lead-response agent yourself. Enter your number for a live call:",
  chatOverlay: [
    { from: "caller", text: "Hi, are you open Saturday?" },
    { from: "ai", text: "Yes! I can book you at 10 AM." },
    { from: "caller", text: "Tuesday works. Thank you!" },
  ],
};

export const realEstateSpeedProblem = {
  eyebrow: "The speed-to-lead problem",
  titleBefore: "Buyers and sellers don't wait.",
  titleAccent: "They call the next agent on the list.",
  lead: "A buyer who wants to see a property, or a seller ready to list, reaches out to several agents at once. The one who replies first, in minutes, not hours, almost always books the showing or the listing appointment.",
  cards: [
    {
      tag: "On the go",
      time: "2:14 PM · Mid-showing",
      title: "You can't answer mid-showing.",
      body: "You're walking a property or driving to the next one when a hot lead calls. It goes to voicemail, and they've already dialed someone else.",
      tone: "risk" as const,
      imageKey: "onTheGo" as const,
      alt: "Real estate agent taking a call on the go",
    },
    {
      tag: "After hours",
      time: "9:04 PM · Sign inquiry",
      title: "Sign calls come at 9 PM.",
      body: "Buyers drive by your listing and call the number on the sign at night and on weekends. No answer means the lead and the listing impression are gone.",
      tone: "risk" as const,
      imageKey: "afterHours" as const,
      alt: "A for-sale sign outside a listed home",
    },
    {
      tag: `With ${name}`,
      time: "< 3s · Booked onto calendar",
      title: "Every lead gets booked.",
      body: "The AI answers instantly, qualifies the buyer or seller, books the showing, and routes it to you, so you spend time closing, not chasing.",
      tone: "good" as const,
      imageKey: "withApta" as const,
      alt: "Happy buyers moving into their new home",
    },
  ],
};

export const realEstateWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Book showings while the lead is",
  titleAccent: "still warm.",
  lead: "Three steps to an AI agent that responds to every buyer and seller and books showings around the clock.",
  steps: [
    {
      num: "01",
      title: "Train on your listings",
      body: `Connect your website, we crawl up to your plan page cap (see pricing), plus listing details, neighborhood guides, and FAQs. ${name} learns your inventory and service areas.`,
    },
    {
      num: "02",
      title: "Respond to every lead",
      body: "Embed a branded chat widget and get a dedicated number where callers reach your AI agent instantly. No missed calls, no cold leads.",
    },
    {
      num: "03",
      title: "Qualify & book showings",
      body: "The agent asks your questions, budget, pre-approval, timeline, checks availability, and books showings or listing consults to your calendar.",
    },
  ],
  illustrativeExample: {
    eyebrow: "Illustrative example",
    text: `A buyer texts about a listing while the agent is at a closing. ${name} answers, asks the basics and books a showing for that evening.`,
    alt: "Real estate agent handing keys to a happy buyer",
    badge: "Closing covered · 6:30 PM showing booked",
  },
};

export const realEstateAudience = {
  eyebrow: "Who it's for",
  titleBefore: "Built for every",
  titleAccent: "kind of agent.",
  lead: `Solo agent or full brokerage, ${name} learns your listings and service areas so every lead gets a fast, relevant response.`,
  roles: [
    {
      key: "residential",
      title: "Residential Sales",
      body: "Buyer & seller representation with instant lead response.",
      qualifiers: ["Buying or selling timeline", "Target neighborhood & budget", "Pre-approval status"],
      routing: "Books private showing or seller walkthrough onto the listing calendar.",
    },
    {
      key: "listing",
      title: "Listing Agents",
      body: "Capture seller leads and book listing consultations.",
      qualifiers: ["Property address & bed/bath count", "Target list window", "Reason for move"],
      routing: "Schedules pricing & CMA consultation while sending address to agent CRM.",
    },
    {
      key: "buyers",
      title: "Buyer's Agents",
      body: "Qualify buyers and book tours before competitors call back.",
      qualifiers: ["Pre-approval letter status", "Price range & must-haves", "Weekend tour availability"],
      routing: "Locks in showing slot in seconds so buyers stop dialing down the list.",
    },
    {
      key: "brokerages",
      title: "Brokerages & Teams",
      body: "Route qualified leads to the right agent automatically.",
      qualifiers: ["Zip code / territory rule", "Price band & language preference", "Team availability sync"],
      routing: "Assigns qualified lead to the right territory specialist with real-time calendar sync.",
    },
    {
      key: "pm",
      title: "Property Management",
      body: "Handle rental inquiries and schedule tours 24/7.",
      qualifiers: ["Move-in date & lease term", "Pet policy & unit size check", "Tour window preference"],
      routing: "Confirms unit availability from approved docs and books a leasing tour.",
    },
    {
      key: "commercial",
      title: "Commercial & Luxury",
      body: "High-touch concierge intake for tenants and investors.",
      qualifiers: ["Asset class or square footage", "Investment or lease horizon", "Principal or rep contact"],
      routing: "Captures concise deal brief and reserves senior broker callback.",
    },
  ],
};

export const realEstateAction = {
  eyebrow: "See it in action",
  titleBefore: "Not an auto-reply,",
  titleAccent: "a real lead conversation.",
  sampleCall: {
    title: "Sample call",
    subtitle: "Live buyer tour intake",
    body: `Hear a natural example of how ${name} qualifies buyer intent and books a Saturday showing on a live line.`,
    transcript: [
      { at: "00:02", speaker: name, text: "Thanks for calling Summit Realty. Are you calling about a property listing or to sell a home?" },
      { at: "00:08", speaker: "Caller", text: "Saw your yard sign on Maple Lane. Is it still available for a showing this weekend?" },
      { at: "00:15", speaker: name, text: "Yes, 412 Maple Lane is active. To help set your tour, are you already pre-approved or working with a buyer's agent?" },
      { at: "00:22", speaker: "Caller", text: "Pre-approved up to $650K, not represented yet. Could we see it Saturday morning?" },
      { at: "00:29", speaker: name, text: "Saturday at 10:30 AM is open. I'll book that now and send your confirmation right away." },
    ],
  },
  outcomeBubble: {
    caption: "The showing is booked while you were out, and your buyer is already picturing move-in day in the right home.",
    alt: "Happy buyers celebrating the home they booked a showing for",
  },
  chatCard: {
    eyebrow: "Chat Agent",
    subtitle: "Brokerage website",
    body: `A visitor browses listings late on a Saturday and asks about a tour. The ${name} chat agent qualifies them and books a showing on the spot, then routes the lead to the right agent on your team.`,
    tabs: [
      {
        key: "buyer",
        label: "Buyer tour (Sat 10:40 PM)",
        messages: [
          { from: "caller", text: "Hi! Is 412 Maple Lane open for a showing tomorrow at 2 PM?" },
          { from: "ai", text: "It is still active! Just two quick questions before I lock the slot—are you pre-approved and planning a move in the next 90 days?" },
          { from: "caller", text: "Yes, pre-approved up to $650k and relocating next month." },
          { from: "ai", text: "Booked for tomorrow at 2:00 PM with Maya Lin. Calendar invite & property sheet sent." },
        ],
      },
      {
        key: "seller",
        label: "Seller listing consult",
        messages: [
          { from: "caller", text: "Thinking of listing our 4-bed in Northside this spring. Can someone walk through pricing?" },
          { from: "ai", text: "Happy to help. Is it a single-family home, and are you hoping to list within 30 to 60 days?" },
          { from: "caller", text: "Yes, single-family, aiming for May." },
          { from: "ai", text: "Thursday at 4:30 PM is open for an on-site listing consult. Shall I reserve it for you?" },
        ],
      },
    ],
  },
};

export const realEstateIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Plugs into the calendars and CRMs",
  titleAccent: "agents already use.",
  lead: `Showings book into Google or Outlook; HubSpot or Zoho keep buyer and seller leads organized. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}).`,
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

export const realEstateScenarios = {
  eyebrow: "Illustrative scenarios",
  titleBefore: "Illustrative agent",
  titleAccent: "scenarios",
  items: [
    {
      quote: "Speed-to-lead is everything. Now every inquiry gets an instant reply and a booked showing, staff stopped losing buyers to whoever called back first.",
      meta: "buyer's agent team · buyer inquiry response",
    },
    {
      quote: "It qualifies buyers before they hit their calendar, so their showings are with serious, pre-approved people. Huge time saver.",
      meta: "buyer's agent · pre-qualified showings",
    },
    {
      quote: "The brokerage's website chat used to be dead weight. Now it routes qualified leads to the right agent and books tours overnight.",
      meta: "brokerage office · website chat routing",
    },
  ],
};

export const realEstateFaq = {
  eyebrow: "FAQs",
  title: "Questions agents ask us.",
  lead: "Everything you need to know before turning on AI lead response.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear it first? Use Call Me at the top of the page or ",
    demoLink: "book a walkthrough",
    demoAfter: " with our team.",
  },
  items: [
    {
      q: "What is an AI receptionist for real estate agents?",
      a: `${name} answers phone and chat 24/7, qualifies buyer/seller intent from your rules, and books showings into your calendar.`,
    },
    {
      q: `Is ${name} an answering service for realtors?`,
      a: "Yes. Instant lead response after hours so prospects don’t call the next agent, then books the showing when it’s a fit.",
    },
    {
      q: "How much does it cost? Is there a free trial?",
      a: "Plans are priced by included conversations a month, with a per-conversation overage rate on paid plans. See live plans and prices on the pricing page. Start with a free trial, no credit card required.",
    },
    {
      q: "Do you serve real estate agents in the US and Canada?",
      a: `Yes. ${name} is built for real estate agents and brokers across the United States and Canada.`,
    },
    {
      q: "Can it respond to leads instantly, even after hours?",
      a: `Yes. Speed-to-lead wins deals. ${name}'s AI answers calls and web chats within seconds, 24/7, nights, weekends, and open-house Sundays, so a buyer or seller who reaches out at 10 PM gets an instant response and a booked appointment instead of a voicemail.`,
    },
    {
      q: "Does it qualify buyers and sellers before booking?",
      a: "Yes. The agent asks your qualifying questions, budget, pre-approval, timeline, location, whether they're buying or selling, and routes hot leads to you while booking showings or listing consultations for qualified prospects.",
    },
    {
      q: "Can it book showings and sync to my calendar?",
      a: `Yes. ${name} integrates with Google Calendar and Outlook, shows your real-time availability, and books showings and listing appointments directly into your calendar with automatic reminders to cut no-shows.`,
    },
    {
      q: "Can it answer questions about my listings?",
      a: `Connect your website and listing pages and ${name} trains on them, so the AI can answer questions about price, location, features, and availability using your actual content, then capture the lead and book a tour.`,
    },
    {
      q: "Does it work for a team or brokerage with multiple agents?",
      a: "Yes. One dashboard handles multiple agents and locations. Leads and appointments route to the right agent based on your rules, with real-time availability across the team.",
    },
    {
      q: "How long does it take to set up?",
      a: "Most real estate teams are live in under 10 minutes after connecting your site, services and calendar.",
    },
  ],
};

export const realEstateGuides = [
  { label: "Real estate answering services for buyer and seller calls", href: `${base}/blogs/real-estate-answering-services` },
  { label: "Auto Missed-Call Text-Back for SMBs", href: `${base}/blogs/auto-missed-call-text-back-smbs-recover-lost-revenue-2026` },
  { label: "AI Receptionist vs Human Receptionist for SMBs", href: `${base}/blogs/ai-receptionist-vs-human-receptionist-smb-2026` },
  { label: "AI Voice Agents for Appointment Booking 24/7", href: `${base}/blogs/ai-voice-agents-appointment-booking-24-7` },
  { label: "Insurance Agents", href: `${base}/for/insurance-agents` },
  { label: "Home Services", href: `${base}/for/home-services` },
  { label: "See plans and pricing", href: `${base}/pricing` },
];

export const realEstateClosing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "Stop losing leads to slow replies.",
  lead: `Join real estate agents using ${name} as their AI receptionist to catch every lead and book showings around the clock.`,
  button: "Start free trial",
  note: {
    before: "Or ",
    link: "book a demo",
    after: " with our team to test showing routing live.",
  },
};
