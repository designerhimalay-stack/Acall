// Structured content for /whatsapp.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const whatsappMeta = {
  title: `WhatsApp AI Agent for Appointment Booking | ${name}`,
  description: `${name}'s WhatsApp agent answers messages 24/7 and books appointments. WhatsApp fees are passed through at cost, with no markup.`,
};

export const whatsappHero = {
  eyebrow: "WhatsApp",
  titleBefore: "WhatsApp agent that",
  titleAccent: "books the appointment",
  lead: "Answer the messages customers already send, then put the visit on the calendar.",
  overview: `${name}'s WhatsApp agent answers messages 24/7 in the US and Canada, handles bookings, FAQs, reminders and lead capture, and writes the appointment to your calendar. It also covers calls, web chat and email. WhatsApp fees are passed through at cost, with no markup.`,
  checks: [
    "Bookings, FAQs, reminders and lead capture",
    "Calls, web chat and email use the same agent",
    "20+ languages in the US and Canada",
    "Setup takes under 10 minutes",
  ],
  actions: {
    trial: "Start free trial",
    trialHref: `${base}/pricing`,
    demo: "Book a demo",
    demoHref: nav.demo.href,
  },
};

export const whatsappUseCases = {
  eyebrow: "Use cases",
  titleBefore: "What the WhatsApp agent",
  titleAccent: "handles",
  lead: "After-hours WhatsApp messages still get a clear answer and a booked time, without a staff member watching the phone.",
  items: [
    {
      icon: "calendar",
      title: "Bookings",
      body: "Collect the service, the time and the contact, then book into Google Calendar or Outlook.",
    },
    {
      icon: "help",
      title: "FAQs",
      body: "Answer hours, prices, location and preparation from the information you provide.",
    },
    {
      icon: "bell",
      title: "Reminders",
      body: "Follow up so a booked visit is not forgotten the next morning.",
    },
    {
      icon: "inbox",
      title: "Lead capture",
      body: "Save the name and what they need when they are not ready to book yet.",
    },
  ],
  scenario: {
    tag: "Illustrative scenario",
    headline: "10:15 PM WhatsApp inquiry → confirmed 11:00 AM appointment",
    body: "After-hours WhatsApp messages still get a clear answer and a booked time, without a staff member watching the phone.",
    thread: [
      { who: "Customer", time: "10:14 PM", text: "Hi! Do you have any facial appointments open tomorrow late morning?" },
      { who: "AI Agent", time: "10:14 PM", text: "Hello! Yes—we have 10:30 AM and 11:15 AM open tomorrow with Maya. Which works better?" },
      { who: "Customer", time: "10:15 PM", text: "11:15 AM please!" },
      { who: "AI Agent", time: "10:15 PM", text: "Booked for 11:15 AM tomorrow. Calendar invite & reminder sent." },
    ],
  },
};

export const whatsappHowItWorks = {
  eyebrow: "How it works",
  titleBefore: "Five steps,",
  titleAccent: "under 10 minutes",
  lead: "Connect WhatsApp to the same trained brain powering your voice, web chat, and email channels.",
  steps: [
    { num: "1", title: "Start the trial", body: "Open the free trial from the pricing page." },
    { num: "2", title: "Train it", body: "Add your site, services and the answers you want sent on WhatsApp." },
    { num: "3", title: "Forward your number", body: `${name} supports call forwarding. Porting an existing number depends on your market.` },
    { num: "4", title: "Turn on WhatsApp", body: "Use the same agent for WhatsApp, calls, web chat and email." },
    { num: "5", title: "Go live", body: "Setup takes under 10 minutes once hours and a calendar are connected." },
  ],
};

export const whatsappIncluded = {
  eyebrow: "Features",
  titleBefore: "What is",
  titleAccent: "included",
  note: `WhatsApp is available on plans that include it.`,
  linkLabel: "See live pricing",
  linkHref: `${base}/pricing`,
  items: [
    { icon: "whatsapp", title: "WhatsApp", body: "Messages get an answer 24/7, including evenings and weekends." },
    { icon: "chat", title: "Calls and chat", body: "Phone, website chat and email use the same knowledge and booking rules." },
    { icon: "globe", title: "Languages", body: `${name} supports 20+ languages in the US and Canada.` },
    {
      icon: "sync",
      title: "Integrations",
      body: `Google Calendar, Outlook, Microsoft 365, Zapier, Jobber, Mindbody, Google Meet, Gmail and Teams. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}).`,
    },
    { icon: "shield", title: "Healthcare", body: `${name} is HIPAA compliant.` },
    { icon: "receipt", title: "WhatsApp fees", body: "WhatsApp fees are passed through at cost, with no markup." },
  ],
};

export const whatsappPlanFeatures = {
  eyebrow: "Related plan features",
  titleBefore: "Overage and",
  titleAccent: "outbound sequences",
  items: [
    {
      badge: "Usage protection",
      title: "Overage per conversation",
      body: "Keep answering past your monthly included conversations. Extra conversations are billed per conversation at your plan's rate. Trials stop at the cap. Unanswered, voicemail, busy, and failed outbound calls do not count.",
    },
    {
      badge: "Paid voice add-on",
      title: "Outbound AI calling sequences",
      body: "Call a contact list in up to 3 steps with wait times between steps. Excel upload with consent confirmation, working hours and time zone, Do Not Call checks, and opt-outs that cancel pending calls for that number. Each sequence has its own call history and delivery report. A paid add-on on plans with voice, available after the free trial.",
    },
    {
      badge: "Channel inclusion",
      title: "WhatsApp",
      body: "AI handles WhatsApp conversations on plans that include it. Live plan inclusions are on the pricing page.",
    },
  ],
};

export const whatsappFaq = {
  eyebrow: "FAQs",
  title: "Questions before you switch",
  lead: "Quick answers before you switch.",
  help: {
    title: "Still have questions?",
    body: "Talk with us about WhatsApp for your callers.",
    demoBefore: "Ready to test live? See ",
    demoLink: "Book demo",
    demoAfter: " for a quick guided walkthrough.",
  },
  items: [
    {
      q: "What can the WhatsApp agent do?",
      a: "It answers WhatsApp messages 24/7, covers bookings, FAQs, reminders and lead capture, and writes the appointment to your calendar.",
    },
    {
      q: "Are WhatsApp fees marked up?",
      a: "WhatsApp fees are passed through at cost, with no markup.",
    },
    {
      q: "Does this require a certain plan?",
      a: "WhatsApp is available on plans that include it. See the pricing page for live plan details and a free trial.",
    },
    {
      q: "How long does setup take?",
      a: "Setup takes under 10 minutes.",
    },
    {
      q: "Can I keep my phone number?",
      a: `Yes. ${name} supports call forwarding. Porting an existing number depends on your market.`,
    },
    {
      q: "Which languages does it use?",
      a: `${name} supports 20+ languages in the US and Canada.`,
    },
  ],
};

export const whatsappClosing = {
  pill: "Free trial",
  title: "Put WhatsApp on the same agent as the phone",
  lead: "Follow up automatically with outbound AI calling sequences (paid add-on on plans with voice; not on trial). Start the free trial or book a demo. WhatsApp fees are passed through at cost, with no markup.",
  button: "Start free trial",
  note: {
    before: "Explore all channel features on ",
    link: "See features",
    after: " or compare live plans.",
  },
};

export const whatsappRelated = [
  { label: "See pricing & plans", href: `${base}/pricing` },
  { label: "Features overview", href: `${base}/features` },
  { label: "WhatsApp setup KB", href: `${base}/knowledge-base/whatsapp-and-sms` },
  { label: "Integrations", href: `${base}/integrations` },
];
