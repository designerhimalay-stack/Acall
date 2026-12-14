// Copy and structured data for the AI Appointment Booking page (/ai-appointment-booking).
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const bookingMeta = {
  title: `AI Appointment Booking Software | ${name}`,
  description: `${name} books appointments by phone, chat, WhatsApp and email. It reads your Google or Microsoft 365 calendar and offers only open times.`,
};

export const bookingLinks = {
  trial: "#start",
  pricing: `${base}/pricing`,
  demo: nav.demo.href,
  integrations: `${base}/integrations`,
};

export const bookingHero = {
  eyebrow: "AI appointment booking",
  titleBefore: "AI appointment booking that writes to",
  titleAccent: "your real calendar.",
  lead: `Your callers pick a time while they are still on the phone. ${name} offers open slots from your Google Calendar or Microsoft 365, collects the details your team needs and confirms the booking by call, chat, WhatsApp or email.`,
  marketLine: "Serving service businesses across the United States and Canada.",
  checks: [
    "Reads busy times from Google Calendar or Microsoft 365",
    "Matches the right provider, service and location",
    "Reschedule or cancel in the same conversation",
    "Confirmations and reminders by email or WhatsApp",
    "Free 15-day trial, no credit card",
  ],
  actions: {
    trial: "Start free trial",
    demo: "Book a demo",
    tryLive: "Try live AI",
  },
  callMeTitle: "Hear the booking agent yourself. Enter your number for a live call:",
  caption: "What your front desk sees the next morning: callers already booked onto the week calendar.",
};

export const slotMatcher = {
  eyebrow: "Live matching",
  titleBefore: "Pick a service.",
  titleAccent: "See real open slots.",
  lead: "Callers never pick from a generic form. The agent checks provider skills, location hours, and live busy blocks before offering a time.",
  services: [
    {
      id: "consult",
      name: "New Patient Consult · 45m",
      provider: "Dr. Elena Patel",
      location: "Downtown Clinic",
      channel: "Phone · Google Calendar",
      slots: ["Tue 10:30 AM", "Tue 2:15 PM", "Wed 9:00 AM"],
      busyNote: "11:30 AM–1:00 PM blocked",
      confirmNote: "Email confirmation + 24h reminder",
    },
    {
      id: "salon",
      name: "Cut & Color · 60m",
      provider: "Maya Ortiz (Senior Stylist)",
      location: "Westside Studio",
      channel: "WhatsApp · Microsoft 365",
      slots: ["Tue 10:00 AM", "Thu 1:30 PM", "Fri 4:00 PM"],
      busyNote: "Wed off · 15m buffer applied",
      confirmNote: "WhatsApp + email reminder",
    },
    {
      id: "virtual",
      name: "Virtual Advisory · 30m",
      provider: "Marcus Hill",
      location: "Google Meet Link",
      channel: "Web Chat · Google Calendar",
      slots: ["Today 4:00 PM", "Thu 11:00 AM", "Fri 10:00 AM"],
      busyNote: "Auto-attaches Google Meet URL",
      confirmNote: "Calendar invite with video link",
    },
  ],
};

export const bookingCapabilities = {
  eyebrow: "Booking that follows your rules",
  titleBefore: "Every rule enforced",
  titleAccent: "before the slot is offered.",
  lead: "Availability, buffers, provider matching, virtual links, reschedules, and reminders in one flow.",
  items: [
    {
      key: "availability",
      title: "Live availability.",
      body: "Checks connected calendar and offers only times that are still free.",
    },
    {
      key: "matching",
      title: "Provider and service matching.",
      body: "Maps which providers handle which services and checks who is free.",
    },
    {
      key: "locations",
      title: "Locations.",
      body: "Per-location hours; plans with location-based routing check the requested location first.",
    },
    {
      key: "virtual",
      title: "Virtual visits.",
      body: "Adds Google Meet or Zoom links to virtual appointments in the confirmation.",
    },
    {
      key: "reschedule",
      title: "Reschedule and cancel.",
      body: "Customers change or cancel in the same call or chat and the calendar updates.",
    },
    {
      key: "reminders",
      title: "Confirmations and reminders.",
      body: "Email or WhatsApp confirmations and reminders on plans that include them.",
    },
  ],
};

export const bookingWorkflow = {
  eyebrow: "How it works",
  titleBefore: "From calendar sync",
  titleAccent: "to confirmed invite.",
  lead: "Four steps so your schedule stays full without double-booking or phone tag.",
  steps: [
    {
      num: "01",
      title: "Connect your calendar.",
      body: "Link Google Calendar or Microsoft 365; busy times block slots and new bookings write back as events.",
    },
    {
      num: "02",
      title: "Set services, providers and locations.",
      body: "Define offerings, who delivers them, and hours per person or site.",
    },
    {
      num: "03",
      title: "Let the agent book.",
      body: "Offers open times, collects details, and confirms across calls, chat, WhatsApp, and email.",
    },
    {
      num: "04",
      title: "Confirm and remind.",
      body: "Sends confirmations and scheduled reminders; customers can change times without phone tag.",
    },
  ],
  illustrativeExample: {
    label: "Illustrative example · 9:40 PM",
    body: "A caller finds a salon at 9:40 PM, books a Tuesday 10:00 AM cut with her usual stylist, receives an email confirmation, and the front desk sees it on the calendar the next morning.",
  },
};

export const bookingDestinations = {
  eyebrow: "Booking destinations",
  titleBefore: "Where bookings go",
  titleAccent: "once confirmed.",
  lead: "Your Google Calendar or Microsoft 365 stays the source of truth, with one-way CRM and field-tool sync on supported plans.",
  tools: [
    { key: "google-calendar", title: "Google Calendar" },
    { key: "outlook", title: "Outlook / Exchange" },
    { key: "google-meet", title: "Google Meet" },
    { key: "hubspot", title: "HubSpot" },
    { key: "zoho-crm", title: "Zoho CRM" },
    { key: "jobber", title: "Jobber" },
    { key: "mindbody", title: "Mindbody" },
    { key: "whatsapp", title: "WhatsApp" },
  ],
  pillars: [
    { title: "Calendars", body: "Google Calendar & Microsoft 365 act as live source of truth—zero double-booking." },
    { title: "Reminders", body: "Automated email or WhatsApp confirmations & reminders cut no-shows." },
    { title: "Multi-location", body: "Per-site hours and location-based routing check the requested branch first." },
  ],
};

export const bookingFits = {
  eyebrow: "Where it fits",
  titleBefore: "Scheduling tuned to",
  titleAccent: "your business.",
  items: [
    {
      title: "Clinics and medical practices",
      body: "Take new and returning appointment requests after hours and fill open slots.",
      href: `${base}/for/clinics`,
    },
    {
      title: "Dentists",
      body: "Book cleanings and exams around each provider's schedule.",
      href: `${base}/for/dentists`,
    },
    {
      title: "Salons and spas",
      body: "Match the service to the stylist and keep the calendar current.",
      href: `${base}/for/salons-spas`,
    },
    {
      title: "Home services",
      body: "Book the visit with the address already captured.",
      href: `${base}/for/home-services`,
    },
    {
      title: "Yoga studios and fitness trainers",
      body: "Offer sessions and classes without playing phone tag.",
      href: `${base}/for/yoga-studios`,
    },
    {
      title: "Real estate agents and property managers",
      body: "Schedule showings and tours across locations.",
      href: `${base}/for/real-estate-agents`,
    },
  ],
};

export const bookingGuides = [
  { label: "AI Receptionist", href: `${base}/ai-receptionist` },
  { label: "Features", href: `${base}/features` },
  { label: "Integrations", href: `${base}/#integrations` },
  { label: "AI Dispatch", href: `${base}/ai-dispatch` },
  { label: "AI Answering Service", href: `${base}/ai-answering-service` },
];

export const bookingFaq = {
  eyebrow: "FAQs",
  title: "Questions about AI appointment booking.",
  lead: "Calendar sync, rescheduling, multi-location routing, and human handoffs.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear it book live? Use ",
    demoLink: "Call Me",
    demoAfter: " at the top of the page.",
  },
  items: [
    {
      q: "Which calendars does AptaCall use?",
      a: "Google Calendar and Microsoft 365 (Outlook). Busy times on the calendar block slots, and confirmed appointments are written back as events.",
    },
    {
      q: "Can customers reschedule or cancel?",
      a: "Yes. They can change or cancel in the same call or chat, and the calendar updates.",
    },
    {
      q: "Which channels can book?",
      a: "Phone, website chat, WhatsApp on plans that include it, and email.",
    },
    {
      q: "Can it book at more than one location?",
      a: "Yes. Add each location with its address and hours. Plans with location-based routing check the requested location first.",
    },
    {
      q: "What if the caller wants a person?",
      a: "You set the handoff rules. The agent can transfer, schedule a callback or email your staff with the details.",
    },
    {
      q: "Do I need to set up a lot of rules?",
      a: "You define your services, providers, locations and hours. The agent then books against what you set, and you can review every conversation.",
    },
  ],
};

export const bookingClosing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "Let your calendar fill itself.",
  lead: `Connect a calendar, add your services and put ${name} on the phone.`,
  button: "Start free trial",
  note: {
    before: "Or try ",
    link: "Call Me",
    after: " at the top of the page for a live demo.",
  },
};
