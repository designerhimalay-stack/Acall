// Copy and structured data for the AI Outbound Calling page (/ai-outbound-calling).
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const outboundMeta = {
  title: `AI Outbound Calling Sequences for Teams | ${name}`,
  description: `Your ${name} agent follows up with consented contacts by text or AI call, in up to 3 steps on your hours, with Do Not Call checks. Paid add-on.`,
};

export const outboundLinks = {
  trial: `${base}/pricing`,
  pricing: `${base}/pricing`,
  demo: nav.demo.href,
  features: `${base}/features`,
};

export const outboundHero = {
  eyebrow: "AI outbound calling",
  titleBefore: "Follow-ups that happen",
  titleAccent: "even when your team is busy.",
  lead: `Your team stops chasing the same list by hand. Upload contacts who agreed to hear from you, and your ${name} agent follows up in up to three steps, by text message or AI call, on the days and hours you set.`,
  marketLine: "Serving service businesses across the United States and Canada.",
  addonNote: "Paid add-on on plans with voice. Not included in the free trial. Add-on price: from $1/mo on Solo, $10/mo on Silver & Starter.",
  checks: [
    "Up to 3 steps: a message (text) or an AI call",
    "Waits, working days, hours and time zone you choose",
    "Consent confirmed at upload, Do Not Call list checked before every contact",
    "Daily and hourly limits your admin sets",
    "Free trial, no credit card",
  ],
  actions: {
    trial: "Start free trial",
    demo: "Book a demo",
    tryLive: "Try live AI",
  },
  callMeTitle: "Hear the answering agent yourself. Enter your number for a live call:",
  caption:
    "Your three steps on one screen: a friendly text first, an AI call a few days later, a last reminder, so nobody on your team has to remember to call back.",
};

export const sequenceBuilder = {
  eyebrow: "Interactive sequence",
  titleBefore: "Three steps on one screen,",
  titleAccent: "timed to your hours.",
  lead: "Choose a message or an AI call for each step, set waits in days, and pick which call results trigger a retry.",
  steps: [
    {
      id: "step1",
      stepLabel: "Step 1 · Day 0",
      channel: "Text message",
      wait: "Immediate on start",
      opening: `Hi Sarah, this is ${name} for Maple Clinic. You asked for an annual check-in reminder—reply or tap to pick a slot this week.`,
      instruction: "Send friendly opening text with booking link; honor STOP immediately.",
      window: "Mon–Fri · 9:00 AM–6:00 PM EST",
    },
    {
      id: "step2",
      stepLabel: "Step 2 · Wait 3 days",
      channel: "AI call",
      wait: "3 days after Step 1 if unbooked",
      opening: `Hi Sarah, calling from Maple Clinic following up on your annual check-in reminder. Would Thursday morning work for a quick visit?`,
      instruction: "Up to 200-char greeting; offer live calendar times or accept callback request.",
      window: "Mon–Fri · 9:00 AM–6:00 PM EST",
    },
    {
      id: "step3",
      stepLabel: "Step 3 · Wait 5 days",
      channel: "AI call or text",
      wait: "5 days after Step 2 if unbooked",
      opening: `Quick last check-in from Maple Clinic—we still have Friday openings if you'd like to schedule this month.`,
      instruction: "Final touchpoint; close sequence cleanly if unbooked or opt-out received.",
      window: "Outside-window dials defer to next 9:00 AM EST",
    },
  ],
  retryTriggers: ["No answer", "Busy", "Voicemail", "Call me later"],
};

export const outboundCapabilities = {
  eyebrow: "Outbound with limits you control",
  titleBefore: "Outbound built around",
  titleAccent: "consent and guardrails.",
  lead: "Every sequence respects your working hours, organization caps, and Do Not Call rules automatically.",
  items: [
    {
      key: "dnc",
      title: "Do Not Call and opt-outs.",
      body: "DNC list checked at upload and before each dial; opt-outs cancel pending calls and blocked numbers cannot be added.",
    },
    {
      key: "sequence",
      title: "Sequences of up to three steps.",
      body: "Each sequence has its own contacts, steps, waits and report; waits are set in days.",
    },
    {
      key: "hours",
      title: "Your hours, your time zone.",
      body: "Set working days, daily start/end time, and time zone; calls due outside the window move to the next allowed start.",
    },
    {
      key: "retry",
      title: "Retries by result.",
      body: "Choose retry triggers (no answer, busy, voicemail, call me later), retry count, and gap between retries.",
    },
    {
      key: "limits",
      title: "Org-wide call limits.",
      body: "Organization admins set daily and hourly call limits across all active sequences.",
    },
    {
      key: "consent",
      title: "Consent confirmation on every upload.",
      body: `Confirm consent or legal authorization for the file; ${name} records confirmation with a timestamp.`,
    },
  ],
};

export const outboundWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Upload a consented list.",
  titleAccent: "Let your agent follow up.",
  lead: "From Excel upload to delivery reports and call transcripts, without manual dialing.",
  steps: [
    {
      num: "01",
      title: "Set the line and greeting.",
      body: `Calls go out from your ${name} phone number; write opening line (up to 200 characters) and calling instructions per step.`,
    },
    {
      num: "02",
      title: "Upload your list.",
      body: "Excel file (.xlsx or .xls, sample available) with consent confirmation before processing.",
    },
    {
      num: "03",
      title: "Build up to three steps.",
      body: "Choose wait before each step and which outcomes trigger another try.",
    },
    {
      num: "04",
      title: "Review the results.",
      body: "Per-sequence call history, delivery report, recordings, and transcripts in dashboard.",
    },
  ],
  illustrativeExample: {
    label: "Family clinic · Annual reminders",
    body: "A clinic office manager uploads patients who asked for annual reminders; a text goes out first, an AI call follows 3 days later for anyone who has not booked, freeing her Friday afternoon.",
  },
};

export const outboundCompliance = {
  eyebrow: "Consent and plans",
  titleBefore: "Plans and",
  titleAccent: "consent.",
  leadBefore: "Optional paid add-on on plans with voice (not in free trial). See ",
  leadLink: "pricing",
  leadAfter: " for live monthly rates. Unanswered, voicemail, busy, and failed calls do not count toward conversations.",
  pillars: [
    {
      title: "Consent first",
      body: "You confirm consent or legal authorization on every Excel upload. US and Canada numbers only.",
    },
    {
      title: "Quiet hours",
      body: "Working days, daily start/end windows, and time zones prevent calls from going out too early or late.",
    },
    {
      title: "Easy opt-out",
      body: "STOP and opt-out paths are honored on every step, canceling pending calls and blocking future uploads.",
    },
  ],
};

export const outboundFits = {
  eyebrow: "Where it fits",
  titleBefore: "Built for teams with",
  titleAccent: "consented follow-ups.",
  items: [
    {
      title: "Home services",
      body: "Follow up on estimates and book seasonal tune-ups with past customers who agreed to be contacted.",
      href: `${base}/for/home-services`,
    },
    {
      title: "Real estate agents",
      body: "Call leads who asked for listings or a showing, then book the visit.",
      href: `${base}/for/real-estate-agents`,
    },
    {
      title: "Salons and spas",
      body: "Offer a time to clients who have not booked in a while and agreed to reminders.",
      href: `${base}/for/salons-spas`,
    },
    {
      title: "Fitness trainers",
      body: "Reach lapsed members and open a session on your calendar.",
      href: `${base}/for/fitness-trainers`,
    },
    {
      title: "Property management",
      body: "Confirm renewals and maintenance visits with residents.",
      href: `${base}/for/property-management`,
    },
  ],
};

export const outboundGuides = [
  { label: "Features", href: `${base}/features` },
  { label: "Pricing", href: `${base}/pricing` },
  { label: "AI Receptionist", href: `${base}/ai-receptionist` },
  { label: "Lead Qualification", href: `${base}/ai-lead-qualification` },
  { label: "AI Appointment Booking", href: `${base}/ai-appointment-booking` },
];

export const outboundFaq = {
  eyebrow: "FAQs",
  title: "Questions about AI outbound calling.",
  lead: "Sequence limits, quiet hours, consent checks, and add-on billing.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear the voice quality? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: "How many steps can a sequence have?",
      a: "Up to three. You choose the wait before each step and which results trigger a retry.",
    },
    {
      q: "Can I choose when it calls?",
      a: "Yes. Each sequence has its own working days, start and end time, and time zone. Calls that come due outside the window move to the next allowed start.",
    },
    {
      q: "What happens when someone opts out?",
      a: "The number goes on your Do Not Call list and pending calls to that number are canceled. The list is checked at upload and before every dial.",
    },
    {
      q: "Is outbound included in the free trial?",
      a: "No. Outbound is a paid add-on on plans with voice, available after the free trial. See the pricing page for the current add-on price.",
    },
    {
      q: "Do I need consent to upload a list?",
      a: `Yes. You confirm at every upload that you have consent or legal authorization to contact these people. ${name} records that confirmation, but you stay responsible for compliance.`,
    },
    {
      q: "Which phone numbers can it call?",
      a: "US and Canada numbers. Other countries are not enabled by default.",
    },
  ],
};

export const outboundClosing = {
  pill: "Free trial, no credit card required",
  title: "Follow up on your list without the dialing.",
  lead: "Start your free trial, then add outbound when your plan is ready.",
  button: "Start free trial",
  note: {
    before: "Or try ",
    link: "Call Me",
    after: " at the top of the page for a live demo.",
  },
};
