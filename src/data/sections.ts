// Copy for the sections below the channel stack, verbatim from the supplied page content.
// Sections import from this file so copy changes happen in one place.

import { brand } from "./brand";
import { nav } from "./nav";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

// Hero lead and page meta (verbatim from the content).
export const hero = {
  lead: `${brand.name} picks up after-hours calls and website chats, asks what people need, and books into your real calendar, including nights and weekends.`,
};

export const meta = {
  title: `${brand.name} | AI receptionist that answers, qualifies and books`,
  description: hero.lead,
};

export const links = {
  pricing: `${base}/pricing`,
  trial: `${base}/pricing`,
  demo: nav.demo.href,
  // No live-chat widget is embedded yet: the floating chat button opens demo booking.
  liveChat: nav.demo.href,
  callMe: "#call-me",
  integrations: "#integrations",
};

export const beyond = {
  eyebrow: "More than inbound",
  title:
    "Overage, outbound sequences, and WhatsApp when your plan includes them",
  lead: {
    before: "Live limits and rates stay on the ",
    link: "pricing page",
    after: ". Here is what the product can do.",
  },
  items: [
    {
      title: "Overage per conversation",
      body: "Keep answering past your monthly included conversations. Extra conversations are billed per conversation at your plan's rate. Trials stop at the cap. Unanswered, voicemail, busy, and failed outbound calls do not count.",
    },
    {
      title: "Outbound AI calling sequences",
      body: "Call a contact list in up to 3 steps with wait times between steps. Excel upload with consent confirmation, working hours and time zone, Do Not Call checks, opt-out cancellation, and per-sequence reports. Monthly add-on on eligible plans.",
    },
    {
      title: "WhatsApp",
      body: "AI handles WhatsApp conversations on plans that include it, with the same knowledge and booking rules as calls, chat, and email.",
    },
  ],
};

export const steps = {
  eyebrow: "How it works?",
  title: "Up and running in under 10 minutes",
  lead: "Three simple steps to deploy an AI agent that handles your front-desk around the clock.",
  items: [
    {
      step: "Step 1",
      title: "Train Your AI Agent",
      body: "Paste site URLs (we crawl your website pages) and upload PDFs or FAQs. The agent answers from that material. Not from a generic script.",
    },
    {
      step: "Step 2",
      title: "Deploy Chat & Voice",
      body: "Embed a branded chatbot widget on your site in seconds. Get a dedicated inbound phone number where callers speak directly to your AI agent. No hold music, no missed calls.",
    },
    {
      step: "Step 3",
      title: "Book & Sync Instantly",
      body: "The agent qualifies inquiries, presents your services, checks real-time availability across all your locations, and books appointments. Syncing instantly to your calendar.",
    },
  ],
  // Text that appears inside the product screens shown beside each step.
  screens: {
    chat: {
      title: `${brand.name} - Jenny (AI)`,
      initials: "AC",
      greeting:
        `Hello! Welcome to ${brand.name}. My name is Jenny. How can I help you today?`,
      reply: "I'd like to schedule a consultation.",
      placeholder: "Please type your message...",
    },
    phone: {
      title: "AI Phone",
      sub: "Manage phone numbers and AI voice settings for calls.",
      numberTitle: "Your Phone Number",
      numberSub: "Your active phone number for receiving AI-powered calls.",
      columns: ["Phone Number", "Status", "Created", "Actions"],
      number: "(202) 555-0142",
      status: "active",
      created: "31/01/2026",
      voiceTitle: "AI Voice Settings",
      voiceSub: "Customize how your AI assistant sounds on phone calls.",
      greeting: `Hello! Thank you for calling ${brand.name}. My name is Jane.`,
      greeting2: "How may I help you today?",
      greetingNote:
        "First message callers hear. Click Preview to hear how it sounds.",
      rate: "Speaking Rate",
      rateValue: "100%",
    },
    calendar: {
      title: "Calendar",
      range: "Feb 1 - 7, 2026",
      filterLabel: "Filter by:",
      search: "Search prospect...",
      person: "John",
      offices: "All Offices",
      days: ["Sun 1", "Mon 2", "Tue 3", "Wed 4", "Thu 5", "Fri 6"],
      hours: [
        "4 AM",
        "5 AM",
        "6 AM",
        "7 AM",
        "8 AM",
        "9 AM",
        "10 AM",
        "11 AM",
        "12 PM",
      ],
      busy: "Busy",
    },
  },
};

export const problems = {
  eyebrow: "Solving real problems",
  title: "Any of These Problems Sound Familiar?",
  lead: `Missed calls after hours, leads that go cold, or emails back and forth just to book one appointment. ${brand.name}'s AI handles these so you can focus on delivery.`,
  problemLabel: `Problems without ${brand.name}`,
  solutionLabel: `Solution by ${brand.name}`,
  problem: "Calls go to voicemail after hours. Leads disappear.",
  solution:
    "Voice picks up the line after hours so the call does not die in voicemail.",
};

export const automation = {
  eyebrow: "Automation",
  title: "Automated Reminders and Follow-ups",
  lead: "Turn on Automation for your business. Agent follows up on unfinished-chats and calls. Automated follow ups and feedback calls.",
  items: [
    {
      key: "reminders",
      title: "Appointment Reminders",
      body: "You pick 24 hours out or 1 hour out. We send email or WhatsApp. Staff don’t copy-paste reminders.",
    },
    {
      key: "post",
      title: "Post-Appointment Follow-Ups",
      body: "After the visit, an optional note can ask for feedback or a next booking. Keep it short.",
    },
    {
      key: "unfinished",
      title: "Unfinished Chat Follow-Ups",
      body: "Left mid-booking? A light follow-up by email or WhatsApp can ask if they still want a slot.",
    },
    {
      key: "reengage",
      title: "Re-Engagement Campaigns",
      body: `For customers who haven't booked in a while, ${brand.name} automatically triggers a re-engagement campaign. A friendly nudge, a special offer, a seasonal reminder, or a simple check-in, brings them back into your pipeline.`,
    },
  ],
};

export const industries = {
  eyebrow: "Industries",
  titleBefore: "Built for the businesses that keep the",
  titleAfter: "economy running.",
  lead: `Whether you run one location or many, ${brand.name} learns your services, your brand, and your schedule. So every lead gets a relevant, helpful response.`,
  items: [
    {
      key: "barber",
      title: "Barber shops",
      body: "Book cuts and walk-ins without leaving the chair.",
    },
    {
      key: "beauty",
      title: "Beauty & Wellness",
      body: "Spas, salons, and beauty services",
    },
    {
      key: "car",
      title: "Car service",
      body: "Take service bookings when the bay is busy.",
    },
    {
      key: "clinic",
      title: "Clinic",
      body: "Healthcare clinics and medical practices",
    },
    {
      key: "coaching",
      title: "Coaching",
      body: "Life coaches, business coaches, and executive coaches",
    },
    {
      key: "cpa",
      title: "CPA Firm",
      body: "Certified Public Accountants and accounting firms",
    },
    {
      key: "dentists",
      title: "Dentists",
      body: "Dental practices, orthodontists, and oral health clinics.",
    },
    {
      key: "education",
      title: "Education",
      body: "Schools, tutoring centers, and educational institutions",
    },
    {
      key: "financial",
      title: "Financial Advisory",
      body: "Financial planners and investment advisors",
    },
    {
      key: "fitness",
      title: "Fitness & Training",
      body: "Gyms, personal training, and fitness studios",
    },
    {
      key: "home",
      title: "Home Services",
      body: "Plumbers, electricians, HVAC, and home repair services",
    },
    { key: "law", title: "Law Firm", body: "Legal practices and law offices" },
  ],
  more: "& more...",
};

export const integrations = {
  eyebrow: "Integrations",
  title: "Plays well with your existing stack",
  lead: `Appointments sync with your calendar. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${brand.name}). Zero manual work.`,
  items: [
    { key: "google-calendar", title: "Google Calendar" },
    { key: "outlook", title: "Outlook / Exchange" },
    { key: "google-meet", title: "Google Meet" },
    { key: "gmail", title: "Gmail" },
    { key: "microsoft-teams", title: "Microsoft Teams" },
    { key: "whatsapp", title: "WhatsApp" },
    { key: "hubspot", title: "HubSpot" },
    { key: "zoho-crm", title: "Zoho CRM" },
    { key: "jobber", title: "Jobber" },
    { key: "mindbody", title: "Mindbody" },
  ],
  more: "See all integrations",
};

export const faq = {
  eyebrow: "FAQs",
  title: "Questions we get asked a lot",
  lead: "Short answers we give on demos. Setup, phone, and knowledge.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we’ll help you out.",
    demoBefore: "Want a demo call? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  // Only the first answer was supplied. The others are drafted from facts stated elsewhere on the page;
  // confirm them with the product team before launch.
  items: [
    {
      q: "How long does it take to set up?",
      a: `Most businesses are live in under 10 minutes: connect your website, calendar and business hours, add the chat widget, and forward your phone line to your ${brand.name} number. WhatsApp waits on messaging approval. You don't need engineers for the standard setup.`,
    },
    {
      q: `How much does ${brand.name} cost?`,
      a: "Live plans and prices are on the pricing page. Every plan starts with a free 15-day trial, no credit card required. Extra conversations past your monthly included amount are billed per conversation at your plan's rate.",
    },
    {
      q: "Can customers reach us by WhatsApp voice?",
      a: "On plans that include WhatsApp, the agent handles chat and voice on WhatsApp with the same knowledge and booking rules as calls, chat, and email.",
    },
    {
      q: "What happens if the AI doesn't know the answer?",
      a: "The agent answers from the material you give it: your site, PDFs, and FAQs. Not from a generic script. It doesn't invent answers, and your team gets a clear summary of every conversation.",
    },
    {
      q: "Which countries do you serve?",
      a: `${brand.name} is built for service businesses in the US and Canada.`,
    },
    {
      q: "How does the knowledge crawling work?",
      a: "Paste site URLs and we crawl your website pages. You can also upload PDFs or FAQs. The agent answers from that material.",
    },
    {
      q: "Can I customize the chatbot's look and personality?",
      a: "Yes. You embed a branded chatbot widget on your site, and you set the first message callers hear and how your AI assistant sounds on phone calls.",
    },
    {
      q: "Does it work with my existing calendar?",
      a: `Yes. ${brand.name} books into Google Calendar or Microsoft 365 with live availability, and syncs every appointment instantly.`,
    },
  ],
};

export const guide = {
  eyebrow: "Operator guide",
  title: `How ${brand.name} works for appointment-driven businesses`,
  lead: "An AI receptionist for service teams in the US and Canada. One knowledge base, every channel, bookings on a live calendar.",
  items: [
    {
      title: "Train once. Answer everywhere.",
      body: "Connect your website and documents. One agent uses that knowledge on chat, phone, WhatsApp, and email (by plan), then books into Google Calendar or Microsoft 365 with live availability, not a static form.",
    },
    {
      title: "Catch the five-minute window.",
      body: `Most leads go cold when nobody answers in the first few minutes. ${brand.name} runs 24/7, runs your intake, and leaves a confirmed appointment for your staff.`,
    },
    {
      title: "Go live under 10 minutes.",
      body: "Train from your website, connect calendar, embed chat and start taking bookings. Most teams are live under 10 minutes. See ",
      link: "live pricing",
      after: ". Free trial, no credit card required.",
    },
  ],
  builtFor: {
    label: "Built for:",
    links: ["law firms", "dentists", "home services"],
    middle: " and more. Read our ",
    blog: "blog",
    and: " and ",
    kb: "Knowledge Base",
    end: " to learn more.",
  },
};

export const scenarios = {
  eyebrow: "Use cases",
  title: `How teams use ${brand.name} across industries`,
  lead: "Six everyday front-desk problems, and what changes once every call and chat gets answered.",
  items: [
    { name: "Overnight booking", quote: "After-hours callers used to sit in voicemail until Monday. Now they book overnight." },
    {
      name: "Clinic scripts, no advice",
      quote: `${brand.name} follows clinic scripts and never invents clinical advice. Staff only see booked visits.`,
    },
    { name: "Same-day setup", quote: "Setup took minutes. Callers hear a receptionist tone, not a phone tree." },
    { name: "Evening calls captured", quote: "Evening callers used to go to the practice down the street. Chairs now fill overnight." },
    {
      name: "Front desk overflow",
      quote: `${brand.name} books cleanings and consults so the front desk can stay with patients in the chair.`,
    },
    {
      name: "Mid-procedure coverage",
      quote: `While a solo dentist is mid-procedure, ${brand.name} answers and books the cleaning.`,
    },
  ],
  feature: {
    tag: "After-hours coverage",
    body: `When your desk is closed, your callers still reach someone helpful. ${brand.name} takes the after-hours calls and chats, books on your calendar, and leaves your team a clear summary for the morning.`,
  },
};

export const closing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "Stop losing leads to voicemail",
  lead: `Service businesses across India use ${brand.name} chat and WhatsApp so overnight leads don’t go cold.`,
  button: "Start free trial",
  note: {
    before: "Or try ",
    link: "Call Me",
    after: " at the top of the page for a live demo.",
  },
};

export const footer = {
  blurb:
    "AI chat and WhatsApp agents that qualify leads and book appointments for Indian service businesses.",
  columns: [
    {
      title: "Solution For",
      wide: true,
      links: [
        "Clinics & Medical Practices",
        "Veterinary Clinics",
        "Dentists",
        "Home Services",
        "Salons & Spas",
        "Yoga Studios",
        "Fitness Trainers",
        "Law Firms",
        "Real Estate Agents",
        "Financial Advisors",
        "Insurance Agents",
        "Property Management",
      ],
    },
    {
      title: "Product",
      links: [
        "Features",
        "Integrations",
        "Pricing",
        "AI Receptionist",
        "AI Outbound",
        "AI Bookings",
        "AI Dispatch",
        "Lead Qualification",
        "AI Answering",
        "AI Customer Service",
        "After-Hours Answering",
        "Inbound Call Handling",
        "WhatsApp",
        `${brand.name} vs Smith.ai`,
        `${brand.name} vs Rosie`,
        "All comparisons",
        "Blog",
        "FAQ",
        "Knowledge Base",
      ],
    },
    { title: "Legal", links: ["About", "Privacy Policy", "Terms of Service"] },
  ],
  badgeFind: "Find us on",
  badgeName: "Product Hunt",
  copyright: `© 2026 ${brand.name} All rights reserved.`,
  bottomLinks: ["Serving India", "Secure & privacy-minded"],
};
