// Copy and structured data for the AI Receptionist page (/ai-receptionist).
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const receptionistMeta = {
  title: `AI Receptionist Software 24/7 | ${name}`,
  description: `${name} AI receptionist answers calls, chats, and WhatsApp 24/7, qualifies leads, and books appointments. Free trial, no credit card.`,
};

export const receptionistLinks = {
  trial: "#start",
  pricing: `${base}/pricing`,
  features: `${base}/features`,
  demo: nav.demo.href,
  callMe: "#call-me",
  booking: `${base}/ai-appointment-booking`,
  qualification: `${base}/ai-lead-qualification`,
  integrations: `${base}/#integrations`,
};

export const receptionistHero = {
  eyebrow: "AI receptionist for service businesses",
  titleBefore: "Your front desk, answered.",
  titleAccent: "Even when nobody is at the desk.",
  lead: `${name} greets callers and website visitors, answers from your real content, qualifies the request, and books into your calendar on phone, chat, and WhatsApp, around the clock.`,
  marketLine: "Serving service businesses across the United States and Canada.",
  proofLine:
    "Clinics, salons, law firms, and home services use one AI receptionist across every channel, without hiring overnight staff.",
  checks: [
    "Answers calls and chats in seconds",
    "Trains on your website and documents",
    "Books into Google Calendar or Microsoft 365",
    "Free 15-day trial, no credit card",
  ],
  actions: {
    trial: "Start free trial",
    demo: "Book a demo",
    tryLive: "Try live AI",
  },
  callMe: {
    title: "Hear the receptionist yourself. Enter your number for a live call:",
    label: "Enter your number",
    placeholder: "Your number",
    button: "Call Me",
    feedback: "Demo call queued. Keep your phone nearby.",
    invalid: "Enter a valid phone number first.",
  },
  floatCards: {
    metricTitle: "0 missed front-desk moments",
    metricSub: "nights, peaks & overflow",
    inquiryTitle: "New inquiry, 7:14 PM",
    inquiryStatus: "Answered & appointment booked",
    timeline: [
      { label: "Answered in 0.8s", detail: "Greeted caller on main line" },
      { label: "Qualified from KB", detail: "New patient visit · 45 min" },
      { label: "Calendar synced", detail: "Thu 10:30 AM · Confirmed" },
    ],
  },
};

export const frontDeskContrast = {
  eyebrow: "The front-desk problem",
  titleBefore: "Missed greetings become",
  titleAccent: "missed revenue.",
  lead: "When phones ring during appointments and chat sits offline, leads pick the next business that answers. An AI receptionist keeps first contact instant.",
  moments: [
    {
      key: "midday",
      label: "2:15 PM · With a client",
      problemBadge: "During the appointment",
      problemStatus: "2 calls to voicemail · Chat unanswered",
      problemLog: [
        { channel: "Phone · Line 1", outcome: "Voicemail" },
        { channel: "Website chat", outcome: "Left site" },
      ],
      solutionBadge: "With AptaCall",
      solutionStatus: "2 inquiries handled · Calendar updated",
      solutionLog: [
        { channel: "Phone · Line 1", outcome: "Booked Thu 10:30 AM" },
        { channel: "Website chat", outcome: "Qualified & booked" },
      ],
    },
    {
      key: "evening",
      label: "8:40 PM · After hours",
      problemBadge: "Desk closed",
      problemStatus: "Wait until morning · Lead calls next firm",
      problemLog: [
        { channel: "Phone · After-hours", outcome: "No answer" },
        { channel: "WhatsApp", outcome: "Queued till 9 AM" },
      ],
      solutionBadge: "With AptaCall",
      solutionStatus: "Answered 24/7 · Morning summary ready",
      solutionLog: [
        { channel: "Phone · After-hours", outcome: "Booked Fri 9:00 AM" },
        { channel: "WhatsApp", outcome: "FAQ answered · Booked" },
      ],
    },
  ],
  problemTitle: "Your team can't greet every caller while serving clients.",
  problems: [
    "Ringing phones during appointments go to voicemail.",
    "Website visitors leave when chat is offline.",
    "After-hours inquiries wait until morning, and often never call back.",
    "Sticky-note intake never lands on the right calendar.",
  ],
  solutionTitle: "One AI receptionist across every channel.",
  solutions: [
    "Every channel shares one knowledge base and booking rules.",
    "Qualified appointments land on the right calendar.",
    "Your team gets transcripts and summaries instead of sticky notes.",
    "Handoff rules escalate when a human should take over.",
  ],
};

export const howItWorks = {
  eyebrow: "How it works",
  titleBefore: "Live in minutes,",
  titleAccent: "not months.",
  lead: `Train on your business, connect a calendar, and put ${name} on the phone and website.`,
  steps: [
    {
      num: "01",
      key: "train",
      title: "Train on your business",
      body: "Connect your website (up to your plan page cap (see pricing)) and upload FAQs or scripts so answers match your brand.",
    },
    {
      num: "02",
      key: "calendar",
      title: "Connect calendar & hours",
      body: "Sync Google Calendar or Microsoft 365 and set services, buffers, and handoff rules.",
    },
    {
      num: "03",
      key: "live",
      title: "Go live on chat and phone",
      body: "Embed the widget, point a number at the voice agent, and start capturing bookings.",
    },
  ],
  ctaPrimary: "Start free trial",
  ctaSecondary: "See features",
  illustrativeExample: {
    label: "Illustrative example",
    body: `The front desk coordinator at a busy practice is checking in a patient when two lines ring. ${name} answers both, books one caller and schedules a callback for the other, and she never has to say please hold.`,
    lines: [
      { line: "Line 1", caller: "New patient · Cleaning", result: "Booked Thu 10:00 AM" },
      { line: "Line 2", caller: "Follow-up question", result: "Callback set 11:30 AM" },
    ],
  },
};

export const coverage = {
  eyebrow: "What it covers",
  titleBefore: "Reception work that books,",
  titleAccent: "not just answers.",
  lead: `From first hello to confirmed appointment, ${name} handles the moments that used to slip.`,
  items: [
    {
      key: "calls",
      title: "Phone reception",
      body: "Greet inbound callers, answer FAQs, and book while your team stays with clients.",
    },
    {
      key: "availability",
      title: "Calendar booking",
      body: "Offer real availability and write confirmed appointments.",
      href: `${base}/ai-appointment-booking`,
      linkLabel: "Explore AI Bookings",
    },
    {
      key: "website",
      title: "Website chat",
      body: "Capture visitors the moment they ask—day or night.",
    },
    {
      key: "whatsapp",
      title: "WhatsApp",
      body: "Meet customers on the channel they already use.",
    },
    {
      key: "qualify",
      title: "Lead qualification",
      body: "Ask your intake questions before anything hits the calendar.",
      href: `${base}/ai-lead-qualification`,
      linkLabel: "Explore Qualification",
    },
    {
      key: "escalate",
      title: "Smart handoff",
      body: "Escalate or take a message when your rules say a human should step in.",
    },
  ],
};

export const inAction = {
  eyebrow: "See it in action",
  titleBefore: "A receptionist that sounds like your business",
  titleAccent: "and books like one.",
  sampleCall: {
    title: "Sample call",
    subtitle: "Voice call preview · 0:34",
    body: `Hear a sample of how ${name} sounds on a live line. Interactive preview of a standard intake and booking flow.`,
    transcript: [
      { at: "0:04", speaker: "AI", text: "Good evening, Oakridge Practice. How can I help you today?" },
      { at: "0:12", speaker: "Caller", text: "Hi, I'm looking to book an initial consultation this week." },
      { at: "0:19", speaker: "AI", text: "Of course. Initial consults are 45 minutes. I have Thursday at 10:30 AM or 2:00 PM." },
      { at: "0:28", speaker: "Caller", text: "Thursday at 10:30 AM works great." },
      { at: "0:34", speaker: "AI", text: "Booked for Thursday at 10:30 AM—confirmation is on its way." },
    ],
  },
  outcomeCard: {
    badge: "Booked · 7:14 PM",
    caption: "The appointment is on your calendar before your team finishes the current client.",
  },
  chatDemo: {
    title: "Chat Agent",
    subtitle: "Website chat agent · Sunday 4:15 PM",
    body: "A visitor on your services page asks about pricing and availability on a Sunday. Chat answers from your content, qualifies the request, and books on the spot.",
    initialMessages: [
      { from: "visitor", text: "Hi, what's the fee for an initial consultation and do you have anything this week?" },
      {
        from: "agent",
        text: "Initial consultations are $95 for 45 minutes. I have Tuesday at 11:00 AM or Thursday at 9:30 AM open—which works best for you?",
      },
    ],
    prompts: [
      {
        id: "tue",
        label: "Tuesday 11:00 AM works",
        reply: "Perfect. Can I get your name and email so I can lock in Tuesday at 11:00 AM?",
        followupVisitor: "Maya Lin · maya@example.com",
        followupAgent: "All set, Maya! Your consultation is confirmed for Tuesday at 11:00 AM.",
        slot: "Tue 11:00 AM · Confirmed",
      },
      {
        id: "thu",
        label: "Thursday 9:30 AM please",
        reply: "Great choice. Share your name and email and I'll send the Thursday invite right over.",
        followupVisitor: "Daniel Cho · daniel@example.com",
        followupAgent: "Confirmed for Thursday at 9:30 AM, Daniel. Calendar invite sent!",
        slot: "Thu 9:30 AM · Confirmed",
      },
    ],
  },
};

export const receptionistPlans = {
  eyebrow: "Plans",
  title: "Overage, outbound sequences, and WhatsApp",
  lead: {
    before: "Live rates and inclusions stay on the ",
    link: "pricing page",
    after: ".",
  },
  overrides: {
    overage: {
      title: "Overage per conversation",
      body: "Keep answering past your monthly included conversations. Extra conversations are billed per conversation at your plan's rate. Trials stop at the cap. Unanswered, voicemail, busy, and failed outbound calls do not count.",
    },
    whatsapp: {
      title: "WhatsApp on included plans",
      body: "AI handles WhatsApp conversations on plans that include it, with the same agent knowledge and booking rules.",
    },
  },
};

export const receptionistIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Works with the tools",
  titleAccent: "you already use.",
  lead: "Connect calendars and everyday business apps so bookings land where your team already works.",
  note: "Need another CRM or scheduling tool? Ask us. Webhooks and custom HTTP tools cover many stacks.",
  more: "See all integrations",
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

export const receptionistScenarios = {
  eyebrow: "Illustrative scenarios",
  titleBefore: "How businesses use",
  titleAccent: `${name}.`,
  lead: "Composite front-desk workflows built for teams that can't afford missed first contact.",
  items: [
    {
      cite: "Multi-chair salon · daytime overflow",
      outcome: "Phone + chat → one calendar",
      quote:
        "Teams stopped losing callers when the front desk was with clients. Chat and phone now book into the same calendar.",
    },
    {
      cite: "Family clinic · phone + chat",
      outcome: "Trained rules · zero guessing",
      quote:
        "It answers like their front desk wrote the script: hours, services, and booking rules, without inventing prices.",
    },
    {
      cite: "Independent trainer · after-hours coverage",
      outcome: "Nights & lunch breaks covered",
      quote: `As a solo operator staff can't always pick up. ${name} is their receptionist nights and lunch breaks.`,
    },
  ],
};

export const relatedGuides = {
  eyebrow: "Related guides",
  titleBefore: "Keep",
  titleAccent: "reading",
  links: [
    { label: "AI Answering Service", href: `${base}/ai-answering-service` },
    { label: "AI Appointment Booking", href: `${base}/ai-appointment-booking` },
    { label: "Inbound Call Handling", href: `${base}/inbound-call-handling` },
    { label: "After-Hours Answering", href: `${base}/after-hours-answering-service` },
    { label: "Pricing", href: `${base}/pricing` },
  ],
};

export const receptionistFaq = {
  eyebrow: "FAQs",
  title: "Questions about the AI receptionist.",
  lead: `What teams ask before putting ${name} on the front line.`,
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear it first? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: "What does an AI receptionist do?",
      a: "It answers inbound calls and website chats, answers FAQs from your knowledge base, qualifies leads, and books appointments into your calendar.",
    },
    {
      q: "Does it replace my front desk?",
      a: "It covers nights, peaks, and overflow so your team focuses on in-person work. You set handoff rules when a human should take over.",
    },
    {
      q: "How fast can we go live?",
      a: "Most businesses are live in under 10 minutes once hours, calendar and knowledge are connected.",
    },
    {
      q: "Will it invent prices or policies?",
      a: "It should answer from your trained knowledge. If something is missing, it takes a message or offers a human follow-up per your fallback rules.",
    },
    {
      q: "Can it book into Google Calendar or Outlook?",
      a: `Yes. ${name} syncs real availability and books with reminders to reduce no-shows.`,
    },
    {
      q: "Is there a free trial?",
      a: "Yes. Start a free trial with no credit card required, then choose the plan that fits your call and chat volume.",
    },
  ],
};

export const receptionistClosing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "Put an AI receptionist on your front line.",
  lead: `Join service businesses using ${name} to answer every inquiry and book more appointments.`,
  button: "Start free trial",
  note: {
    before: "Or try ",
    link: "Call Me",
    after: " at the top of the page for a live demo.",
  },
};
