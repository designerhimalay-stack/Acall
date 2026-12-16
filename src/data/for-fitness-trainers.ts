// Copy and structured data for /for/fitness-trainers.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const fitnessMeta = {
  title: `AI Receptionist for Gyms & Fitness Trainers | ${name}`,
  description: `AI receptionist and scheduling software for personal trainers, gyms, and fitness studios. Books trials and sessions 24/7 without giving workout advice.`,
};

export const fitnessLinks = {
  trial: `${base}/pricing`,
  demo: nav.demo.href,
  features: `${base}/features`,
  integrations: `${base}/integrations`,
  pricing: `${base}/pricing`,
};

export const fitnessHero = {
  eyebrow: "For personal trainers & fitness studios",
  titleBefore: "AI receptionist for gyms and",
  titleAccent: "fitness trainers",
  lead: `${name} answers class and session questions for gyms, personal trainers and fitness studios in the US and Canada. It books classes, trial sessions and membership consults into your calendar, and answers common membership questions from your published info.`,
  subLead: `${name} is an AI receptionist for fitness trainers and gyms in the US and Canada. It answers calls and website chat 24/7 while you train. It explains sessions and trial offers from your content and books clients into your schedule. It sets up in under 10 minutes. Start with a free trial and no credit card. Live plan prices are on the pricing page.`,
  marketLine: "Serving gyms, personal trainers and fitness studios across the US and Canada.",
  proofLine: "Trainers and boutique studios capture after-hours inquiries, without living on their phones between sessions.",
  checks: [
    "Trainer & studio answering after hours",
    "Books sessions and trials into your calendar",
    "Answers package questions from your content",
    "Free 15-day trial, no credit card · See live pricing",
  ],
  actions: { trial: "Start free trial", demo: "Book a demo", tryLive: "Try live AI" },
  callMeTitle: "Hear the training booking agent yourself. Enter your number for a live call:",
  videoLabel: "Coaching session and after-hours trial booking preview",
};

export const fitnessComparison = {
  eyebrow: "The empty-session problem",
  titleBefore: "Clients book with the trainer",
  titleAccent: "who responds first.",
  lead: "Intro session interest, package questions, and reschedules don't wait for your next break. Training scheduling software that answers live keeps them on your personal trainer schedule.",
  before: {
    tag: "The between-session call",
    title: "Voicemail doesn't fill your personal trainer schedule.",
    alt: "Smiling woman on the phone after a workout",
    items: [
      "After-hours and weekend leads hit voicemail and hire another trainer.",
      "You can't answer while coaching a client.",
      "Website visitors browse packages then leave without booking.",
      "Manual fitness studio scheduling eats time you should spend training.",
    ],
  },
  after: {
    tag: `With ${name}`,
    title: "A booking desk that never skips a set.",
    alt: "Strength training session underway in a booked fitness studio",
    items: [
      "Every call and chat is answered live, in seconds, around the clock.",
      "The AI uses your programs, packages, and availability rules.",
      "Sessions land on your personal trainer schedule with reminders.",
      "You finish the day with booked intros, not a stack of missed DMs and calls.",
    ],
  },
};

export const fitnessWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Your personal trainer scheduling software,",
  titleAccent: "live in under 10 minutes.",
  lead: "Three steps to an AI agent that answers, qualifies leads, and books sessions like a trained studio front desk.",
  steps: [
    {
      num: "01",
      title: "Train on your programs",
      body: "Connect your website plus session types, packages, FAQs, and availability. The AI answers from your content.",
    },
    {
      num: "02",
      title: "Answer every channel",
      body: "Forward your existing number and embed chat so prospects reach your booking agent instantly, with no missed after-hours leads. Porting an existing number depends on your market.",
    },
    {
      num: "03",
      title: "Book the session",
      body: "The agent checks real-time availability and updates your personal trainer schedule with reminders to cut no-shows.",
    },
  ],
  illustrativeExample: {
    eyebrow: "Personal trainer · Mid-session",
    text: `A trainer is with a client when a prospect calls. ${name} answers, books a first session and the trainer sees it after the workout.`,
    alt: "Smiling member checking in at the front desk of a fitness studio",
    badge: "Intro session booked between sets",
  },
};

export const fitnessPrograms = {
  eyebrow: "Built for trainers & studios",
  titleBefore: "Scheduling tuned to how",
  titleAccent: "fitness businesses book.",
  lead: `From solo PTs to boutique fitness studios, ${name} learns the session types and questions that fill your calendar.`,
  programs: [
    {
      key: "one-on-one",
      title: "1:1 Personal Training",
      body: "Book intros and recurring sessions into open slots.",
      badge: "Direct calendar sync",
      rule: "Checks coach availability in Google Calendar, Outlook, or Mindbody and reserves an intro assessment without back-and-forth texts.",
      guardrail: "Answers package & gym-policy questions from your site; never prescribes exercises or medical recovery plans.",
    },
    {
      key: "semi-private",
      title: "Semi-Private / Small Group",
      body: "Qualify package interest and schedule first sessions.",
      badge: "Group capacity rules",
      rule: "Explains small-group time blocks and pairs newcomers into open onboarding slots with automated confirmation reminders.",
      guardrail: "Follows your cap rules and class prerequisites exactly as published.",
    },
    {
      key: "strength",
      title: "Strength & Conditioning",
      body: "Answer program FAQs from your content and book consults.",
      badge: "Zero workout advice",
      rule: "Captures training background, injury clearance notes, and schedule window before booking a 30-min movement screen.",
      guardrail: "Declines program design or pain-rehab advice; hands training programming questions to your coaching staff.",
    },
    {
      key: "online",
      title: "Online Coaching",
      body: "Capture leads and book discovery calls across time zones.",
      badge: "Multi-timezone booking",
      rule: "Detects prospect time zone automatically and drops Google Meet or Zoom discovery links onto your calendar.",
      guardrail: "Screens fit and monthly coaching tier questions using your approved pricing info.",
    },
    {
      key: "boutique",
      title: "Boutique Gyms & Studios",
      body: "Handle fitness studio scheduling for classes and PT add-ons.",
      badge: "Mindbody + Calendars",
      rule: "Routes class intro inquiries and hybrid PT upgrade calls across Google Calendar, Outlook, Mindbody, or Zapier workflows.",
      guardrail: "Never invents trial promotions or membership freeze policies.",
    },
    {
      key: "teams",
      title: "Multi-trainer Teams",
      body: "Route to the right coach based on your rules.",
      badge: "20+ languages supported",
      rule: "Matches callers in 20+ languages by specialty, location, or time window so multi-coach gyms stop dropping after-hours leads.",
      guardrail: "Preserves consistent intake standards across every coach on your roster.",
    },
  ],
};

export const fitnessAction = {
  eyebrow: "See it in action",
  titleBefore: "Booking that fills the session,",
  titleAccent: "without inventing training advice.",
  sampleCall: {
    title: "Sample call",
    subtitle: "Intro session booking",
    body: `Hear how ${name} answers training availability questions, stays out of workout coaching, and books a morning intro session.`,
    transcript: [
      { at: "00:02", speaker: name, text: "Ironwood Performance. Calling to book an intro assessment or ask about training packages?" },
      { at: "00:09", speaker: "Caller", text: "Looking to get started with 1-on-1 personal training—do you have early morning slots before work?" },
      { at: "00:16", speaker: name, text: "Yes, we run 6:00 AM and 7:00 AM intro assessments Monday through Friday. Let's grab tomorrow at 7:00 AM with Coach Jordan." },
      { at: "00:24", speaker: "Caller", text: "7 AM works great. Do I need to bring anything?" },
      { at: "00:29", speaker: name, text: "Just athletic shoes and water—your confirmation text and calendar invite are on the way." },
    ],
  },
  outcomeBubble: {
    caption: "The session is on your calendar by morning, not lost to the trainer who called back first.",
    alt: "Modern fitness studio ready for scheduled personal training",
  },
  chatCard: {
    eyebrow: "Chat Agent",
    subtitle: "Trainer or studio website",
    body: "A visitor browsing your packages asks about pricing and availability. Chat answers from your content, completes fitness studio scheduling or PT booking, and confirms the intro on the spot.",
    transcript: [
      { from: "caller", text: "Do your 8-pack sessions work for semi-private training too?" },
      { from: "ai", text: "Based on our studio guide, semi-private memberships have their own small-group tier, while 8-packs cover 1:1 sessions. Would you like to book a 20-minute goal consult to match the right plan?" },
      { from: "caller", text: "Yes, Saturday around 9:30 AM." },
      { from: "ai", text: "Confirmed for Saturday at 9:30 AM! Calendar invite & studio address sent." },
    ],
  },
};

export const fitnessIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Plugs into the calendars trainers already use,",
  titleAccent: "plus Mindbody where connected.",
  lead: `Book sessions into Google or Outlook, sync leads to HubSpot or Zoho, and connect Mindbody on ${name} plans. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}).`,
  note: `Calendar and Mindbody sync on ${name} plans; other tools connect through Zapier.`,
  moreLabel: "See all integrations",
  moreHref: `${base}/integrations`,
  items: [
    { key: "mindbody", title: "Studios & fitness: Mindbody" },
    { key: "google-calendar", title: "Google Calendar" },
    { key: "outlook", title: "Outlook / Exchange" },
    { key: "google-meet", title: "Google Meet" },
    { key: "gmail", title: "Gmail" },
    { key: "microsoft-teams", title: "Microsoft Teams" },
    { key: "hubspot", title: "HubSpot" },
    { key: "zoho-crm", title: "Zoho CRM" },
    { key: "zapier", title: "Zapier" },
  ],
};

export const fitnessScenarios = {
  eyebrow: "Use cases",
  titleBefore: "How trainers and studios",
  titleAccent: `use ${name}.`,
  items: [
    {
      quote: "Leads that used to text during sessions and go cold now book intros overnight.",
      meta: "Independent PT · personal trainer schedule",
    },
    {
      quote: "Fitness studio scheduling finally happens without the owner living in the inbox.",
      meta: "Boutique fitness studio · training scheduling software",
    },
    {
      quote: "It books into their calendar and never invents training advice. Perfect for after hours.",
      meta: "Online + in-person coach · after-hours booking",
    },
  ],
};

export const fitnessFaq = {
  eyebrow: "FAQs",
  title: "Questions trainers ask us.",
  lead: "Everything you need before turning on AI booking for your training business.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear it first? Use Call Me above or ",
    demoLink: "book a studio demo",
    demoAfter: " with our team.",
  },
  items: [
    {
      q: "What is an AI receptionist for gyms and fitness trainers?",
      a: `${name} answers phone and chat 24/7 and books trials and sessions into your calendar, without giving workout advice.`,
    },
    {
      q: `Is ${name} a gym and personal trainer answering service?`,
      a: `Yes. ${name} works as a gym and personal trainer answering service. It covers calls and chats while you're coaching or the front desk is busy, so leads don't go to voicemail, then books intros, tours and sessions from your availability.`,
    },
    {
      q: "How much does it cost? Is there a free trial?",
      a: "Plans are priced by included conversations a month, with a per-conversation overage rate on paid plans. See live plans and prices on the pricing page. Start with a free trial, no credit card required.",
    },
    {
      q: "Do you serve fitness trainers in the US and Canada?",
      a: `Yes. ${name} is built for personal trainers and fitness studios across the United States and Canada.`,
    },
    {
      q: "Can it manage my personal trainer schedule?",
      a: "Yes. Connect Google Calendar or Outlook; the agent shows real availability and books sessions with reminders.",
    },
    {
      q: "Does it support fitness studio scheduling?",
      a: "Yes. Train it on class or session types, packages, and routing rules for multi-trainer teams.",
    },
    {
      q: `Does ${name} work with Mindbody?`,
      a: `Yes. ${name} integrates with Mindbody, and also books into Google Calendar or Outlook. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}). Other tools connect through Zapier.`,
    },
    {
      q: `Is ${name} personal trainer scheduling software or just a chatbot?`,
      a: "Both. It answers phone and chat 24/7 and books sessions straight into your calendar, so it works as personal training scheduling software, not just a message taker.",
    },
    {
      q: "Will it give workout advice?",
      a: "No. It answers from your approved content and books sessions. Training advice stays with you.",
    },
    {
      q: "How long does setup take?",
      a: "Most fitness trainers are live in under 10 minutes after connecting your site, services and calendar.",
    },
    {
      q: "Can it cover while I'm training clients?",
      a: "Yes. Use it for after-hours only, daytime overflow, or full 24/7 coverage.",
    },
    {
      q: "Can it answer calls in Spanish and other languages?",
      a: `Yes. ${name} supports 20+ languages in the US and Canada, so members and new leads can book in their own language.`,
    },
  ],
};

export const fitnessGuides = [
  { label: "AI Appointment Scheduling Software", href: `${base}/blogs/ai-appointment-scheduling-software-automate-bookings-voice-chat-email` },
  { label: "Automated Appointment Reminder Software Reduces No-Shows", href: `${base}/blogs/automated-appointment-reminder-software-reduces-no-shows` },
  { label: "AI Appointment Scheduling: Conversational AI Replacing Traditional Booking", href: `${base}/blogs/ai-appointment-scheduling-conversational-ai-replacing-traditional-booking` },
  { label: "Yoga Studios", href: `${base}/for/yoga-studios` },
  { label: "Salons & Spas", href: `${base}/for/salons-spas` },
  { label: "See plans and pricing", href: `${base}/pricing` },
];

export const fitnessClosing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "Stop sending new clients to the trainer that answered first.",
  lead: `Join personal trainers and fitness studios using ${name} as their AI receptionist to catch every lead and book sessions around the clock.`,
  button: "Start free trial",
  note: {
    before: "Or ",
    link: "book a demo",
    after: " to test session booking live.",
  },
};
