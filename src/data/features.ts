// Copy for the Features page, verbatim from the supplied Features page content (PDF).
// Apostrophes and hyphens the PDF export dropped are restored ("Don t" -> "Don't",
// "re crawl" -> "re-crawl"). Text that appears only inside product visuals is marked.

import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const featuresMeta = {
  title: `Features | ${name}`,
  description:
    "Train it once on your website and documents. Then your callers can reach you by phone, chat, WhatsApp or email and get the same helpful answer, with bookings on your real calendar.",
};

export const featureLinks = {
  trial: `${base}/pricing`,
  demo: nav.demo.href,
  liveAi: "#call-me",
  pricing: `${base}/pricing`,
  outbound: `${base}/ai-outbound-calling`,
  integrations: `${base}/integrations`,
};

export const featuresHero = {
  eyebrow: "Everything your front desk does, covered",
  titleBefore: "One assistant that helps your callers",
  titleAccent: "on every channel.",
  lead: "Train it once on your website and documents. Then your callers can reach you by phone, chat, WhatsApp or email and get the same helpful answer, with bookings on your real calendar.",
  languages: `${name} supports 20+ languages in the US and Canada.`,
  checks: [
    "Answers from your content, not a generic script",
    "Bookings land on Google or Microsoft 365",
    "Reminders, WhatsApp, and CRM when you need them",
    "Free 15-day trial, no credit card",
  ],
  actions: { trial: "Start free trial", live: "Try live AI", demo: "Book a demo" },
  callMe: {
    title: "Or call our live AI agent now.",
    label: "Enter your number:",
    placeholder: "Your number",
    button: "Call Me",
  },
  caption: "Your callers book themselves straight onto your team's calendar, even after hours.",
  // The chat bubbles are partly garbled in the PDF ("1 AM .", "uesday wo rks"); this is
  // the closest reading. Confirm with the content owner.
  chat: [
    { from: "caller", text: "Hi, are you open Saturday?" },
    { from: "agent", text: "Yes I can book you at 11 AM." },
    { from: "caller", text: "Tuesday works. Thank you" },
  ],
};

export const train = {
  eyebrow: "Smart AI",
  titleBefore: "Train Your AI in",
  titleAccent: "Minutes.",
  lead: "You don't write dialog trees. Paste a URL, drop in docs, set hours, then tune what you hear in Conversations.",
  items: [
    {
      key: "crawl",
      title: "Web Crawling",
      body: "Paste a seed URL. We crawl up to your plan page cap (see pricing) and pull services, pricing, FAQs, bios, and location details into the knowledge base the agent actually searches.",
    },
    {
      key: "docs",
      title: "Document Uploads",
      body: "Drop PDFs, Word, CSV, or pull from Google Drive, Dropbox, or OneDrive. Policies and service lists become answers the agent can cite, not files nobody reads.",
    },
    {
      key: "manage",
      title: "Knowledge Management",
      body: "Add a page, delete stale copy, or re-crawl after a site refresh. Don't leave last year's fees in the knowledge base.",
    },
  ],
};

export const omni = {
  eyebrow: "Omnichannel",
  titleBefore: "Train once. Reuse those answers on",
  titleAccent: "every channel you turn on.",
  lead: `Point ${name} at your content once. The same agent then handles calls, web chat, WhatsApp, and email. Qualifying leads and booking into your calendar without separate tools for each channel.`,
  items: [
    { key: "calls", title: "Calls", body: "Answer inbound calls 24/7 and book before voicemail kicks in" },
    { key: "website", title: "Website", body: "Embed chat on any page, qualify visitors and book without a hand-off" },
    { key: "whatsapp", title: "WhatsApp", body: "Chat and voice where customers already message your business" },
    { key: "email", title: "Email", body: "Reply to inquiries, follow up on leads, and book from the inbox" },
  ],
};

export const chatAgent = {
  eyebrow: "Chat agent",
  titleBefore: "An AI Chat Agent That",
  titleAccent: "Actually",
  titleAfter: "Understands.",
  lead: "It reads open slots from your calendar, offers times, and confirms. Staff only jump in when you want them to.",
  items: [
    {
      key: "widget",
      title: "Embeddable Widget",
      body: "Drop a single line of code onto any page of your website. The branded chat widget appears instantly. Styled to match your logo, colors, and tone.",
    },
    {
      key: "natural",
      title: "Natural Conversations",
      body: "Visitors type in plain language. The AI understands context, asks follow-up questions, and guides them to the right service or appointment. Without feeling robotic.",
    },
    {
      key: "qualify",
      title: "Lead Qualification",
      body: "The agent collects the information you need, service type, preferred time, location, contact details, and hands off a qualified lead to your team or books directly.",
    },
    {
      key: "escalate",
      title: "Smart Escalation",
      body: "If a question is outside the agent's knowledge, it doesn't guess. It offers to connect the visitor to a real person, send an email, or schedule a callback.",
    },
  ],
};

export const voice = {
  eyebrow: "Voice agent",
  titleBefore: "Answer Every Call.",
  titleAccent: "Even at 2 AM.",
  lead: "Not scripted. Not keyword-based. A genuine AI conversation that answers questions, qualifies leads, and books appointments. In your brand's voice.",
  items: [
    {
      key: "number",
      title: "Dedicated Inbound Number",
      body: "Get a real phone number (US or Canadian) that you can promote on your website, Google Ads, and printed materials. Every call goes to your AI agent.",
    },
    {
      key: "callme",
      title: "Call Me Now Widget",
      body: 'Embed a "Call Me" button on your site. Visitors enter their number and your AI agent calls them back. Ideal for demos, after-hours leads, and campaigns.',
    },
    {
      key: "email",
      title: "Email AI Agent. Never Miss an Inbox Inquiry",
      body: "Your AI monitors inboxes, replies intelligently to emails, books appointments directly from threads, and flags complex messages for your team.",
    },
    {
      key: "log",
      title: "Call Logging & Handoff",
      body: "Every call is logged with a summary your team can review. When needed, the agent escalates gracefully. Transfer, callback, or email your staff with full context.",
    },
  ],
};

export const plans = {
  eyebrow: "Plans & channels",
  title: "Keep answering past the monthly cap, call outbound lists, and use WhatsApp when your plan includes it",
  lead: "Conversation limits, overage rates, outbound add-ons and WhatsApp inclusion are shown live on the pricing page.",
  items: [
    {
      key: "overage",
      title: "Overage per conversation",
      body: "Keep answering past your monthly included conversations. Extra conversations are billed per conversation at your plan's rate. Trials stop at the cap. Unanswered, voicemail, busy, and failed outbound calls do not count.",
    },
    {
      key: "whatsapp",
      title: "WhatsApp on included plans",
      body: `${name} handles WhatsApp conversations on plans that include WhatsApp, using the same trained agent knowledge and booking rules as your other channels.`,
    },
  ],
};

export const outbound = {
  eyebrow: "AI outbound",
  titleBefore: "Follow-ups that happen while your team takes care of",
  titleAccent: "the people in front of them.",
  lead: `Upload a list of contacts who agreed to hear from you. ${name} follows up in up to three steps, by text message or AI call, on your schedule, and stops when someone opts out.`,
  checks: [
    "Up to 3 steps per sequence. Each step is a message (text) or an AI call.",
    "You set the wait before each step, from immediately to days later.",
    "Each AI call follows the instructions you write for that step.",
  ],
  notes: [
    "Outbound is a paid add-on on plans with voice, available after the free trial. Add-on price: $1 per month.",
    `Texting needs texting turned on for your ${name} number. You are responsible for consent. Calls and texts go to US and Canada numbers.`,
  ],
  more: "See AI outbound in detail",
  captions: {
    steps: "Your three steps on one screen: a friendly text first, an AI call a few days later, a last reminder, so nobody on your team has to remember to call back.",
    script: "The AI follows the script you write for each step.",
    glance: "Your team sees every follow-up at a glance: when it runs, in your time zone, and how far each list has got.",
    contacts: "Add contacts one at a time or import a spreadsheet, and see at a glance how many are in progress, completed or opted out, so your staff knows who still needs a nudge.",
  },
  guards: [
    { key: "hours", title: "Your hours.", body: "Working days, hours and time zone for each sequence." },
    {
      key: "consent",
      title: "Consent and Do Not Call.",
      body: "You confirm consent at every upload. The Do Not Call list is checked before every contact, and STOP replies opt people out.",
    },
    { key: "limits", title: "Daily limits.", body: "Your admin sets daily and hourly limits for calls and texts across all sequences." },
  ],
};

export const whatsapp = {
  eyebrow: "WhatsApp",
  titleBefore: "WhatsApp:",
  titleAccent: "Same Knowledge! Same Answers!",
  lead: "WhatsApp chat and voice. Same knowledge base as your website and phone agents.",
  items: [
    {
      key: "messaging",
      title: "WhatsApp Messaging",
      body: "Connect Meta WhatsApp Business. The AI answers questions, qualifies leads, and books appointments in chat, including after hours.",
    },
    {
      key: "voice",
      title: "WhatsApp Voice Calling",
      body: "Take AI voice calls over WhatsApp. Ideal for markets where WhatsApp is the default. With natural speech and calendar booking.",
    },
  ],
  followUps: [
    {
      key: "unfinished",
      title: "Unfinished Chat & Call Follow-Ups",
      body: "If they hang up mid-booking, a short follow-up can ask if they still want a time. Keep the tone light.",
    },
    {
      key: "reengage",
      title: "Re-Engagement Campaigns",
      body: "Quiet leads get a seasonal check-in or offer later. Only after reminders are behaving.",
    },
  ],
};

export const booking = {
  eyebrow: "Booking",
  titleBefore: "AI that books into your",
  titleAccent: "live calendar",
  lead: "It reads open slots from your calendar, offers times, and confirms. Staff only jump in when you want them to.",
  items: [
    {
      key: "availability",
      title: "Real-Time Availability",
      body: "The agent pulls live availability from your connected calendars. Busy times from your calendar block the slot. Callers only see times that are still free.",
    },
    {
      key: "matching",
      title: "Provider & Service Matching",
      body: "Define which providers handle which services. Routing follows the provider-service maps you set, plus who's free on the calendar.",
    },
    {
      key: "reminders",
      title: "Confirmation & Reminders",
      body: "After booking, they get a confirmation by email or WhatsApp, whichever you enable. Reminders go out on the schedule you pick so fewer people forget the visit.",
    },
    {
      key: "reschedule",
      title: "Rescheduling & Cancellation",
      body: "Reschedule or cancel in the same chat or call. The calendar updates. No phone tag for a simple time change.",
    },
  ],
};

export const locations = {
  eyebrow: "Locations",
  titleBefore: "One Platform.",
  titleAccent: "All Your Locations.",
  lead: "One office or twenty, physical, virtual, or mixed, managed from the same dashboard.",
  items: [
    {
      key: "physical",
      title: "Physical Locations",
      body: "Add each branch with its address, hours, and services. Callers get the site that matches what they asked for, or the closest open option.",
    },
    {
      key: "routing",
      title: "Location-Based Routing",
      body: "They say which location they want. That calendar is checked first; other sites only come up if it's full.",
    },
    {
      key: "virtual",
      title: "Virtual Locations",
      body: "Set up virtual locations with Google Meet or Zoom. Join links sent automatically.",
    },
    {
      key: "catalog",
      title: "Service Catalog",
      body: "Define services with durations, prices, and provider availability.",
    },
  ],
};

export const hooks = {
  eyebrow: "Integrations",
  titleBefore: "Hooks into calendars and CRMs",
  titleAccent: "you already pay for",
  lead: "We don't ask you to ditch Google or HubSpot. Bookings sync out; webhooks cover weird stacks.",
  more: "See all integrations",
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
};

export const trust = {
  eyebrow: "Security",
  titleBefore: "Built-in Trust & Security",
  titleAccent: "for your Data",
  lead: "Encrypted chats, calls, and bookings data. Built-in compliance support for healthcare and multi-region teams.",
  items: [
    {
      key: "audit",
      title: "Audit Trails",
      body: "Admin actions are logged. Pull the trail when someone asks who changed hours or who peeked at a transcript.",
    },
    {
      key: "residency",
      title: "Data Residency",
      body: "US or Canadian residency options when your contract needs a region.",
    },
    {
      key: "soc2",
      title: "SOC 2-oriented practices",
      body: "We run access control, change management, and monitoring the way SOC 2 reviewers expect. Ask sales for the report status. A website badge isn't a certificate.",
    },
    {
      key: "uptime",
      title: "High availability targets",
      body: "We run redundant cloud infrastructure and monitor production continuously. Ask for current uptime objectives. We don't print vanity SLAs on a marketing page without the matching contract.",
    },
    {
      key: "encryption",
      title: "End-to-End Encryption",
      body: "All data, in transit and at rest, is encrypted using industry-standard protocols (TLS 1.3, AES-256). Conversations, appointment details, and customer information stay secure.",
    },
  ],
};

// "By plan" marks: the PDF places these labels beside the items below. Three more
// "BY PLAN" labels at the end of the PDF list have no clear item; confirm with the
// content owner.
export const bundle = {
  eyebrow: "What is included",
  titleBefore: "Chat, Voice, Booking.",
  titleAccent: "All in one Bundle.",
  lead: "Chat, voice, knowledge, calendar sync, and multi-location booking ship together on paid plans.",
  byPlan: "By plan",
  addOn: "Paid add-on",
  groups: [
    {
      title: "Solutions",
      items: [
        { text: "AI Receptionist: calls, chat, WhatsApp and email on one agent" },
        { text: "AI Answering: 24/7 phone answering with call summaries" },
        { text: "AI Appointment Booking on Google Calendar and Microsoft 365" },
        { text: "AI Dispatch: availability check, job hand-off, urgent call hand-off (custom tools by plan)" },
        { text: "Lead Qualification with your own intake questions" },
        { text: "AI Customer Service: questions, rescheduling, cancellations, hand-off" },
        {
          text: "AI Outbound sequences: up to 3 steps, texts and AI calls, consent at upload, Do Not Call check, daily limits",
          addOn: true,
        },
      ],
    },
    {
      title: "Channels",
      items: [
        { text: "Dedicated US or Canadian phone number, or forwarding" },
        { text: "Website chat widget, branded" },
        { text: "Email agent" },
        { text: "WhatsApp messaging and voice calling", byPlan: true },
        { text: "Call Me Now callback widget" },
      ],
    },
    {
      title: "Knowledge",
      items: [
        { text: "Website crawl (page cap by plan, live from pricing)" },
        { text: "Document upload (PDF, DOCX, CSV)" },
        { text: "Cloud doc import (Drive, Dropbox, OneDrive)" },
      ],
    },
    {
      title: "Booking and locations",
      items: [
        { text: "Real-time calendar sync" },
        { text: "Multiple providers and service matching", byPlan: true },
        { text: "Multiple locations, physical and virtual", byPlan: true },
        { text: "Location-based routing", byPlan: true },
        { text: "Google Meet and Zoom links" },
        { text: "Public booking page", byPlan: true },
        { text: "Confirmations and reminders by email or WhatsApp", byPlan: true },
        { text: "Unfinished chat and call follow-ups, re-engagement", byPlan: true },
      ],
    },
    {
      title: "Team and integrations",
      items: [
        { text: "Call logging, summaries and transcripts" },
        { text: "Hand-off by transfer, callback or email" },
        { text: "CRM push, one way: HubSpot, Zoho CRM, Jobber, Mindbody", byPlan: true },
        { text: "Outbound webhooks and custom HTTP tools", byPlan: true },
        { text: "Slack notifications", byPlan: true },
        { text: "Audit trail and access logging" },
        { text: "20+ languages in the US and Canada" },
      ],
    },
  ] as { title: string; items: { text: string; byPlan?: boolean; addOn?: boolean }[] }[],
  details: {
    title: "Plan details (live from pricing)",
    rows: [
      { label: "Included conversations:", value: "From 5 conversations a month" },
      { label: "Overage per conversation:", value: "$0.75 / conversation" },
      { label: "WhatsApp included:", value: "Included on supported plans" },
      { label: "Outbound add-on price:", value: "$1 / month add-on" },
    ],
  },
};

// FAQ: questions verbatim. Only the first answer was supplied; the others are drafted
// from facts stated elsewhere on this page. Confirm them with the product team.
export const featuresFaq = {
  eyebrow: "FAQs",
  title: "Questions We Get Asked A Lot.",
  lead: "Here's everything you need to know before getting started.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want a demo call? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: "What's the difference between the Chat Agent and the Voice Agent?",
      a: "Chat is the site widget. Voice is the phone line. Same knowledge and booking rules. Use one or both.",
    },
    {
      q: "How many pages can the AI crawl from my website?",
      a: "We crawl up to your plan page cap. The cap for each plan is shown live on the pricing page.",
    },
    {
      q: "Can I use both physical and virtual locations?",
      a: "Yes. One office or twenty, physical, virtual, or mixed, managed from the same dashboard. Virtual locations use Google Meet or Zoom, with join links sent automatically.",
    },
    {
      q: `Which calendars and CRMs does ${name} integrate with?`,
      a: "Google Calendar and Outlook / Exchange for bookings, plus Google Meet, Gmail, Microsoft Teams and WhatsApp. CRM push is one way, to HubSpot, Zoho CRM, Jobber and Mindbody, by plan. Webhooks cover other stacks.",
    },
    {
      q: "Is the chat widget customizable?",
      a: "Yes. The branded chat widget is styled to match your logo, colors, and tone.",
    },
    {
      q: "What happens when the AI can't answer a question?",
      a: "It doesn't guess. It offers to connect the visitor to a real person, send an email, or schedule a callback.",
    },
    {
      q: "How does provider and service matching work?",
      a: "You define which providers handle which services. Routing follows the provider-service maps you set, plus who's free on the calendar.",
    },
    {
      q: "What security and compliance do you offer?",
      a: "Data is encrypted in transit and at rest (TLS 1.3, AES-256), admin actions are logged, and US or Canadian residency is available. We run SOC 2-oriented practices; ask sales for the report status.",
    },
  ],
};
