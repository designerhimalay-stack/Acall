// Structured content for /inbound-call-handling.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const inboundMeta = {
  title: `Inbound Call Handling AI | ${name}`,
  description: `AI inbound call handling that greets callers, answers service questions, qualifies leads, and books appointments into your calendar 24/7.`,
};

export const inboundHero = {
  eyebrow: "Inbound call handling for service businesses",
  titleBefore: "Inbound call handling that",
  titleAccent: "converts callers into bookings.",
  lead: `${name}'s voice agent greets inbound callers, answers from your knowledge base, qualifies the request, and schedules the appointment while your team stays focused.`,
  marketLine: "Serving service businesses across the United States and Canada.",
  checks: [
    "Natural inbound voice conversations",
    "Live calendar booking during the call",
    "Shared knowledge with chat and WhatsApp",
    "Free 15-day trial, no credit card",
  ],
  actions: {
    trial: "Start free trial",
    demo: "Book a demo",
    tryLive: "Try live AI",
  },
  callMeTitle: "Hear the inbound agent yourself. Enter your number for a live call:",
  caption: "Paid ads, referrals, and Google calls stop dying in voicemail when every inbound ring gets a live, on-brand answer.",
  trialHref: `${base}/pricing`,
  demoHref: nav.demo.href,
};

export const inboundProblem = {
  eyebrow: "The inbound problem",
  titleBefore: "Every unanswered inbound call",
  titleAccent: "is a lost booking.",
  lead: "Reception overflow, lunch breaks, and busy chairs turn paid ad clicks and referrals into voicemail. AI inbound handling keeps the line productive.",
  without: {
    badge: "Overflow hour",
    title: "Your best marketing dies on the second ring.",
    items: [
      "Callers abandon after two rings when staff are with clients.",
      "Intake questions take staff time away from revenue work.",
      "Notes from phone tags get lost before they hit the calendar.",
      "Campaign spikes overwhelm a single front-desk person.",
    ],
  },
  withProduct: {
    badge: `With ${name}`,
    title: "Inbound calls that end in a confirmed appointment.",
    items: [
      "Qualified callers leave with a confirmed appointment.",
      "Unqualified callers are politely filtered by your script.",
      "Call summaries land in your dashboard for follow-up.",
      "The same knowledge powers phone, chat, and WhatsApp.",
    ],
  },
};

export const inboundSteps = {
  eyebrow: "How it works",
  titleBefore: "From first ring",
  titleAccent: "to booked visit.",
  lead: `Build the script, connect knowledge and calendar, then route inbound calls to ${name}.`,
  steps: [
    {
      num: "01",
      title: "Build the call script",
      body: "Add services, qualifying questions, and handoff rules the voice agent should follow.",
    },
    {
      num: "02",
      title: "Connect knowledge & calendar",
      body: "Crawl your site (up to your plan page cap (see pricing)) and sync availability so offers are real.",
    },
    {
      num: "03",
      title: "Route inbound calls",
      body: `Forward your business line or overflow to ${name} and monitor Conversations.`,
    },
  ],
  ctas: {
    trialLabel: "Start free trial",
    trialHref: `${base}/pricing`,
    featuresLabel: "See features",
    featuresHref: `${base}/features`,
  },
};

export const inboundCards = {
  eyebrow: "Inbound scenarios",
  titleBefore: "Built for the calls that",
  titleAccent: "pay for your ads.",
  lead: "Whether it is a new lead or a returning client, the agent stays on-script and books when it can.",
  items: [
    { icon: "bolt", title: "Campaign overflow", body: "Absorb spikes from ads and mailers without hiring temps." },
    { icon: "checklist", title: "New-lead intake", body: "Run your qualifying questions before anything hits the calendar." },
    { icon: "calendar", title: "Service booking", body: "Match the request to the right service and open slot." },
    { icon: "phone", title: "Reception overflow", body: "Cover lunch, peaks, and multi-line moments." },
    { icon: "transcript", title: "Call summaries", body: "Hand your team a clean transcript instead of a sticky note." },
    { icon: "route", title: "Smart routing", body: "Escalate or take a message when your rules require a human." },
  ],
};

export const inboundAction = {
  eyebrow: "See it in action",
  titleBefore: "Inbound voice that qualifies and books",
  titleAccent: "in one conversation.",
  sampleCall: {
    badge: "Sample call · Generic demo clip",
    caption: `Hear a sample of how ${name} sounds on a live line. This shared clip is a generic demo until scenario recordings ship.`,
    outcome: "The lead that rang during lunch shows up as a confirmed consultation.",
  },
  chatPreview: {
    badge: "Chat Agent · Same knowledge on chat",
    title: "Consistent answers across voice and web chat",
    body: "Website visitors get the same answers and booking rules as phone callers, so your brand stays consistent across every inbound channel.",
    transcript: [
      { who: "Inbound caller", text: "Hi, I saw your ad for new-patient dental exams—do you take Delta Dental?" },
      { who: "Voice agent", text: "Yes, we accept Delta Dental PPO plans. Let's get a quick contact check—are you looking for a morning or afternoon cleaning this week?" },
      { who: "Inbound caller", text: "Thursday afternoon around 2 PM if possible." },
      { who: "Voice agent", text: "Dr. Patel has Thursday at 2:15 PM open. I'll reserve that slot and text your confirmation now." },
    ],
  },
};

export const inboundIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Connect the stack behind",
  titleAccent: "every inbound call.",
  lead: "Calendars, CRM, and everyday tools stay in sync with what the voice agent books.",
  chips: ["Google Calendar", "Outlook / Exchange", "Google Meet", "Gmail", "Microsoft Teams", "HubSpot", "Zoho CRM"],
  note: "One phone number is included in every plan at no extra cost. Extra numbers and porting an existing number depend on your market.",
  linkLabel: "See all integrations",
  linkHref: `${base}/integrations`,
  calloutTag: "Illustrative example",
  calloutText: "Inbound callers get the same answers and booking rules as your website chat, so every channel stays consistent.",
};

export const inboundScenarios = {
  eyebrow: "Illustrative scenarios",
  title: "Illustrative inbound voice scenarios",
  items: [
    {
      quote: "The ad calls used to die at lunch. Now the AI books them and they only jump in when the script says escalate.",
      by: "Insurance agency · campaign overflow",
    },
    {
      quote: "Intake on the phone used to eat the afternoon. Qualified consults land on the calendar without staff answering every ring.",
      by: "Financial advisory · inbound scheduling",
    },
    {
      quote: "Showing buyers means staff miss listing calls. Inbound handling keeps those leads from going to another agent.",
      by: "Real estate · mobile overflow",
    },
  ],
};

export const inboundFaq = {
  eyebrow: "FAQs",
  title: "Questions about inbound call handling.",
  lead: `What to know before routing your business line to ${name}.`,
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear it first? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: `Can ${name} handle inbound phone calls?`,
      a: "Yes. On plans with voice, callers hear a natural conversation that uses your knowledge base and live calendar availability.",
    },
    {
      q: "Does it work with our existing number?",
      a: `You can forward or route inbound calls to the ${name} voice agent. One phone number is included in every plan at no extra cost. Extra numbers and porting an existing number depend on your market.`,
    },
    {
      q: "Will it invent prices or policies?",
      a: "It should answer from your trained knowledge. If something is missing, it takes a message or offers a human follow-up per your fallback rules.",
    },
    {
      q: "Can it qualify leads before booking?",
      a: "Yes. Add your intake questions and the agent books only when the caller fits your rules.",
    },
    {
      q: "Does chat use the same knowledge as phone?",
      a: "Yes. Phone, website chat, and WhatsApp share one knowledge base and booking configuration.",
    },
    {
      q: "How fast can inbound voice go live?",
      a: "After script, knowledge, and calendar are connected, most teams route overflow quickly. Carrier number timelines can vary.",
    },
  ],
};

export const inboundClosing = {
  pill: "Free trial, no credit card required",
  title: "Turn inbound calls into booked appointments.",
  lead: `Deploy ${name} voice for inbound call handling without hiring another phone person.`,
  button: "Start free trial",
  note: {
    before: "Want to test first? Use ",
    link: "Call Me",
    after: " above or book a walkthrough with our team.",
  },
};

export const inboundRelated = [
  { label: "AI Receptionist", href: `${base}/ai-receptionist` },
  { label: "After-hours answering", href: `${base}/after-hours-answering-service` },
  { label: "WhatsApp agent", href: `${base}/whatsapp` },
  { label: "See plans and pricing", href: `${base}/pricing` },
];
