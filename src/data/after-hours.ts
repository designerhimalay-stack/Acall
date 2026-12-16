// Structured content for /after-hours-answering-service.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const afterHoursMeta = {
  title: `After-Hours Answering Service AI | ${name}`,
  description: `AI after-hours answering service that picks up nights, weekends, and holidays, qualifies callers, and books appointments. Free trial available.`,
};

export const afterHoursHero = {
  eyebrow: "After-hours answering for service businesses",
  titleBefore: "After-hours answering that",
  titleAccent: "books the job. Not just messages.",
  lead: `Nights, weekends, and holidays still convert when ${name} answers live, qualifies the caller, and schedules the next available appointment into your calendar.`,
  marketLine: "Serving service businesses across the United States and Canada.",
  checks: [
    "24/7 phone and chat coverage",
    "Books real calendar slots after hours",
    "Follows your intake and escalation rules",
    "Free 15-day trial, no credit card",
  ],
  actions: {
    trial: "Start free trial",
    demo: "Book a demo",
    tryLive: "Try live AI",
  },
  callMeTitle: "Hear the after-hours agent yourself. Enter your number for a live call:",
  caption: "Service businesses capture night and weekend demand without staffing a traditional answering service.",
  trialHref: `${base}/pricing`,
  demoHref: nav.demo.href,
};

export const afterHoursLeak = {
  eyebrow: "The after-hours leak",
  titleBefore: "After-hours voicemail is",
  titleAccent: "a silent lead leak.",
  lead: "Urgent callers will not wait until 9 AM. Competitors who answer first win the booking, especially on nights and weekends.",
  without: {
    badge: "10 PM voicemail",
    title: "Traditional after-hours coverage still drops the ball.",
    items: [
      "Weekend callers hit voicemail and dial the next Google result.",
      "Message services capture names but rarely book appointments.",
      "Staff start Monday buried in callbacks instead of confirmed visits.",
      "Overflow rules are unclear, so urgent and non-urgent look the same.",
    ],
  },
  withProduct: {
    badge: `With ${name}`,
    title: "Wake up to a filled calendar. Not a voicemail pile.",
    items: [
      "Callers get answers and a booked slot the same night.",
      "Your team wakes up to confirmed visits, not a callback backlog.",
      "Rules keep out-of-scope requests from clogging the schedule.",
      "Chat stays live on the website while the office is closed.",
    ],
  },
};

export const afterHoursSteps = {
  eyebrow: "How it works",
  titleBefore: "Night coverage that",
  titleAccent: "still follows your rules.",
  lead: `Define what can book overnight, train on your FAQs, and point the line at ${name}.`,
  steps: [
    {
      num: "01",
      title: "Set after-hours rules",
      body: "Define what can be booked overnight, what needs a callback, and when to escalate.",
    },
    {
      num: "02",
      title: "Train on FAQs and services",
      body: "Crawl your site (up to your plan page cap (see pricing)) so night answers match daytime policy.",
    },
    {
      num: "03",
      title: `Point the line at ${name}`,
      body: "Forward overflow or after-hours calls and keep chat live on the website.",
    },
  ],
  ctas: {
    trialLabel: "Start free trial",
    trialHref: `${base}/pricing`,
    featuresLabel: "See features",
    featuresHref: `${base}/features`,
  },
};

export const afterHoursCards = {
  eyebrow: "Built for closed-door demand",
  titleBefore: "When the office is closed,",
  titleAccent: "the pipeline shouldn't be.",
  lead: `From emergency home-service calls to Sunday spa bookings, ${name} keeps nights productive.`,
  items: [
    { icon: "clock", title: "Nights & weekends", body: "Answer when your competitors are on voicemail." },
    { icon: "calendar", title: "Same-night booking", body: "Offer real slots and send confirmations automatically." },
    { icon: "checklist", title: "Intake after dark", body: "Run your qualifying questions before anything hits the calendar." },
    { icon: "alert", title: "Escalation rules", body: "Route true emergencies or VIP callers per your playbook." },
    { icon: "chat", title: "Website after hours", body: "Keep chat booking while the storefront is locked." },
    { icon: "sparkles", title: "Monday ready", body: "Start the week with booked work, not callback chaos." },
  ],
};

export const afterHoursAction = {
  eyebrow: "See it in action",
  titleBefore: "After-hours intake that",
  titleAccent: "still sounds like your brand.",
  sampleCall: {
    badge: "Sample call · Generic demo clip",
    caption: `Hear a sample of how ${name} sounds on a live line. This shared clip is a generic demo until scenario recordings ship.`,
    outcome: "The visit is confirmed overnight, so your team starts Monday already booked.",
  },
  chatPreview: {
    badge: "Chat Agent · After-hours chat",
    title: "Sunday website visitor handled automatically",
    body: "A Sunday website visitor asks if you are open. Chat explains hours, answers FAQs from your content, and books the next weekday appointment before they bounce.",
    messages: [
      { who: "Visitor", time: "Sun 8:14 PM", text: "Are you open tomorrow morning for an urgent repair visit?" },
      { who: "Agent", time: "Sun 8:14 PM", text: "Our office opens at 8:00 AM Monday. We have 9:00 AM and 10:30 AM slots open—would you like me to reserve 9:00 AM?" },
      { who: "Visitor", time: "Sun 8:15 PM", text: "Yes, 9:00 AM works. Thanks!" },
    ],
  },
};

export const afterHoursIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Calendars and tools that",
  titleAccent: "keep nights in sync.",
  lead: "Bookings and follow-ups land where your daytime team already works.",
  chips: ["Google Calendar", "Outlook / Exchange", "Google Meet", "Gmail", "Microsoft Teams", "HubSpot", "Zoho CRM"],
  note: "One phone number is included in every plan at no extra cost. Extra numbers and porting an existing number depend on your market. We'll help you pick a clean after-hours route.",
  linkLabel: "See all integrations",
  linkHref: `${base}/integrations`,
  calloutTag: "Illustrative example",
  calloutText: "After the integrations are connected, after-hours callers still reach a clear answer and a booked slot. Your team reads the summary in the morning.",
};

export const afterHoursScenarios = {
  eyebrow: "Illustrative scenarios",
  title: "Illustrative night coverage scenarios",
  items: [
    {
      quote: "Weekend emergency calls used to vanish into voicemail. Now they book Sunday night for Monday morning.",
      by: "HVAC company · after-hours overflow",
    },
    {
      quote: `Teams stop paying a traditional answering service to take vague messages. ${name} books real appointments.`,
      by: "Dental practice · weekend coverage",
    },
    {
      quote: "Nights used to mean lost PI intakes. After-hours callers now wake up already on the calendar.",
      by: "Law firm · night intake",
    },
  ],
};

export const afterHoursFaq = {
  eyebrow: "FAQs",
  title: "Questions about after-hours answering.",
  lead: `How ${name} differs from a traditional answering service.`,
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear it first? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: "Is this a traditional answering service?",
      a: `No. ${name} is AI that answers with your hours, services, and policies, then books into your calendar instead of taking a vague message.`,
    },
    {
      q: "Can it book appointments at night?",
      a: "Yes. If your calendar shows open slots and your rules allow it, the agent books consultations and sends confirmations automatically.",
    },
    {
      q: "What happens if the caller needs a human?",
      a: "Configure handoff: take a message, offer a callback window, or escalate based on your rules.",
    },
    {
      q: "Does it work on holidays?",
      a: "Yes. Coverage follows your schedule: nights, weekends, and holidays, so you are not relying on staff to remember forwarding.",
    },
    {
      q: "Can website chat stay live after closing?",
      a: "Yes. The same knowledge base and booking rules power chat while the office is closed.",
    },
    {
      q: "How long does setup take?",
      a: "Most businesses set their after-hours rules and go live in under 10 minutes once calendar and knowledge are connected.",
    },
  ],
};

export const afterHoursClosing = {
  pill: "Free trial, no credit card required",
  title: "Stop losing leads after closing time.",
  lead: `Use ${name} as your AI after-hours answering service across the US and Canada.`,
  button: "Start free trial",
  note: {
    before: "Or ",
    link: "book a demo",
    after: " with our team to test an overnight flow live.",
  },
};

export const afterHoursRelated = [
  { label: "AI Receptionist", href: `${base}/ai-receptionist` },
  { label: "Inbound call handling", href: `${base}/inbound-call-handling` },
  { label: "WhatsApp agent", href: `${base}/whatsapp` },
  { label: "See plans and pricing", href: `${base}/pricing` },
];
