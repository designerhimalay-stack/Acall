// Copy and structured data for /for/salons-spas.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const salonsMeta = {
  title: `Salon Answering Service & AI Receptionist | ${name}`,
  description: `Answering service and AI receptionist for salons and spas. Books hair, nail and spa visits 24/7 without inventing prices or policies. Free trial, no credit card.`,
};

export const salonsLinks = {
  trial: "#start",
  demo: nav.demo.href,
  features: `${base}/features`,
  integrations: `${base}/#integrations`,
  pricing: `${base}/pricing`,
};

export const salonsHero = {
  eyebrow: "For salons, spas & beauty studios",
  titleBefore: "Salon answering service and",
  titleAccent: "AI receptionist for salons and spas",
  lead: `${name} is an AI receptionist and salon answering service for salons and spas in the US and Canada. It answers every call and website chat and books hair, nails, and wellness visits 24/7, so clients book with you, not the salon that picked up first.`,
  marketLine: "Serving salons, spas and beauty studios across the US and Canada.",
  proofLine: "Salons and spas fill last-minute openings after hours, without hiring a night front desk.",
  checks: [
    "Salon answering after hours",
    "Books hair, spa & wellness visits",
    "Follows your stylist & service rules",
    "Free 15-day trial, no credit card · See live pricing",
  ],
  actions: { trial: "Start free trial", demo: "Book a demo", tryLive: "Try live AI" },
  callMeTitle: "Hear the salon booking agent yourself. Enter your number for a live call:",
  incomingBadge: { label: "Incoming call", number: "(512) 555-0142" },
};

export const salonsComparison = {
  eyebrow: "The empty-chair problem",
  titleBefore: "Clients book with the salon",
  titleAccent: "that responds first.",
  lead: "Color consults, spa packages, and last-minute openings happen when your front desk is closed. Salon booking software that answers live keeps them on your schedule.",
  before: {
    tag: "The after-hours booking call",
    title: "Voicemail doesn't fill your chair schedule.",
    alt: "Hairstylist blow-drying a client while booking calls go unanswered",
    items: [
      "After-hours callers ready to book color or a facial hit voicemail and try another salon.",
      "Stylists and therapists can't answer while with a client.",
      "Website visitors browse services then leave without booking.",
      "Front desk spends mornings returning messages that could have booked overnight.",
    ],
  },
  after: {
    tag: `With ${name}`,
    title: "A front desk that never misses a booking.",
    alt: "Salon front desk booking a client appointment on a tablet",
    items: [
      "Every call and chat is answered live, in seconds, around the clock.",
      "The AI uses your services, providers, and salon FAQs.",
      "Hair, nail, and spa appointments land in your real calendar.",
      "You open to booked appointments, not a pile of callbacks.",
    ],
  },
};

export const salonsWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Your salon booking software,",
  titleAccent: "live in minutes.",
  lead: "Three steps to an AI agent that answers, explains services, and books appointments like a trained front desk.",
  steps: [
    {
      num: "01",
      title: "Train on your salon",
      body: "Connect your website plus services, providers, hours, and FAQs. The AI answers from your content.",
    },
    {
      num: "02",
      title: "Answer every channel",
      body: "Get a dedicated number and embed chat so clients reach your booking agent instantly, with no missed after-hours inquiries.",
    },
    {
      num: "03",
      title: "Schedule & book",
      body: "The agent checks availability and completes spa appointment booking with reminders to cut no-shows.",
    },
  ],
  illustrativeExample: {
    eyebrow: "Illustrative example",
    text: `A stylist is mid-color when the phone rings. ${name} books the caller with the right stylist and service, and nobody has to step away from the chair.`,
    alt: "Owner checking bookings on a tablet at the counter",
    badge: "Stylist stays in the chair",
  },
};

export const salonsServices = {
  eyebrow: "Built for beauty & wellness",
  titleBefore: "Booking tuned to how",
  titleAccent: "salons fill chairs.",
  lead: `From neighborhood hair salons to full-service spas and med spas, ${name} learns the service and provider questions that matter.`,
  categories: [
    {
      key: "hair",
      title: "Hair & Color",
      body: "Book cuts, color, and balayage with the right stylist.",
      duration: "90–150 min",
      rule: "Matches balayage & full color exclusively to color-certified stylists and confirms consult timing.",
      policy: "Quotes only listed starting service ranges from your menu—never invents pricing.",
    },
    {
      key: "nails",
      title: "Nails & Beauty",
      body: "Fill manicure and pedicure openings from phone and chat.",
      duration: "45–75 min",
      rule: "Offers back-to-back gel manicure + pedicure blocks when both nail stations are open.",
      policy: "Notes soak-off add-on duration automatically before booking.",
    },
    {
      key: "spa",
      title: "Spa & Facials",
      body: "Schedule facials, massages, and spa packages after hours.",
      duration: "60–90 min",
      rule: "Checks treatment room & esthetician pairing before confirming a package slot.",
      policy: "Shares approved arrival instructions and cancellation window automatically.",
    },
    {
      key: "medspa",
      title: "Med Spa Services",
      body: "Answer approved FAQs and book consults per your rules.",
      duration: "30 min consult",
      rule: "Answers from your approved prep & contraindication sheets only; schedules provider consult.",
      policy: "Escalates clinical candidacy questions directly to your clinical coordinator.",
    },
    {
      key: "teams",
      title: "Multi-Provider Teams",
      body: "Route bookings to available stylists and therapists.",
      duration: "Team routing",
      rule: "Checks requested stylist first, then offers next open team member if caller wants today.",
      policy: "Syncs each provider's real calendar and break blocks in real time.",
    },
    {
      key: "walkins",
      title: "Walk-ins & Openings",
      body: "Capture same-day interest when a chair opens up.",
      duration: "Same-day fill",
      rule: "Reschedules cancellations smoothly and offers newly freed openings to incoming inquiries.",
      policy: "Enforces your deposit or late-cancellation policy without making up exceptions.",
    },
  ],
};

export const salonsAction = {
  eyebrow: "See it in action",
  titleBefore: "Booking that fills the chair.",
  titleAccent: "It does not invent salon policies.",
  sampleCall: {
    title: "Sample call",
    subtitle: "After-hours color & spa booking",
    body: `Hear how ${name} matches a caller with the right stylist, shares your salon cancellation rule, and confirms the appointment.`,
    transcript: [
      { at: "00:02", speaker: name, text: "Luna Salon & Spa, how can I help with your appointment today?" },
      { at: "00:08", speaker: "Caller", text: "Hi, do you have an opening with Maya for a haircut and partial highlights this Saturday?" },
      { at: "00:15", speaker: name, text: "Maya has a 2:00 PM color-and-cut block open on Saturday. Shall I reserve that for you?" },
      { at: "00:22", speaker: "Caller", text: "Yes! Also what's your cancellation policy if plans change?" },
      { at: "00:29", speaker: name, text: "Per salon policy, we ask for 24 hours' notice for color appointments. You're booked for Saturday at 2 PM—text confirmation is on the way." },
    ],
  },
  outcomeBubble: {
    caption: "The appointment is on your schedule by morning, not lost to the salon that called back first.",
    alt: "Client getting a hair wash at a salon after booking",
  },
  chatCard: {
    eyebrow: "Chat Agent",
    subtitle: "Salon website",
    body: "A visitor browsing services asks about facials and availability. Chat answers from your content, helps with spa appointment booking, and books a visit on the spot.",
    transcript: [
      { from: "caller", text: "Do you have two facial openings tomorrow around 11 AM for a birthday treat?" },
      { from: "ai", text: "Tomorrow at 11:00 AM we have two treatment rooms open for our 60-minute Signature Hydrating Facial. Would you like both reserved?" },
      { from: "caller", text: "Yes! Do we need to arrive early?" },
      { from: "ai", text: "We ask guests to arrive 10 minutes ahead. Both spots are booked—reminder texts are set." },
    ],
  },
};

export const salonsIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Plugs into the calendars salons already use,",
  titleAccent: "plus Mindbody where connected.",
  lead: `Book appointments into Google or Outlook, sync leads to HubSpot or Zoho, and connect Mindbody via Zapier or your existing workflow where available. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}).`,
  note: `Calendar sync is native on ${name} plans; Mindbody connectivity depends on your Mindbody setup and available connectors (including Zapier).`,
  moreLabel: "See all integrations",
  moreHref: `${base}/integrations`,
  items: [
    { key: "mindbody", title: "Salons & spas: Mindbody" },
    { key: "google-calendar", title: "Google Calendar" },
    { key: "outlook", title: "Outlook / Exchange" },
    { key: "google-meet", title: "Google Meet" },
    { key: "gmail", title: "Gmail" },
    { key: "microsoft-teams", title: "Microsoft Teams" },
    { key: "hubspot", title: "HubSpot" },
    { key: "zoho-crm", title: "Zoho CRM" },
  ],
};

export const salonsScenarios = {
  eyebrow: "Illustrative scenarios",
  titleBefore: "How salons and spas",
  titleAccent: `use ${name}.`,
  items: [
    {
      quote: "Color consults used to die in voicemail. Now clients book overnight.",
      meta: "Boutique hair salon · salon booking",
    },
    {
      quote: "Phone and chat actually schedule. The salon booking software piece that was missing is in place.",
      meta: "Full-service spa · spa appointment booking",
    },
    {
      quote: `Staff are with clients all day. ${name} is their front desk so staff can stay in the chair.`,
      meta: "Independent stylist suite · after-hours booking",
    },
  ],
};

export const salonsFaq = {
  eyebrow: "FAQs",
  title: "Questions salons and spas ask us.",
  lead: "Everything you need before turning on AI booking for your salon or spa.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear it first? Use Call Me above or ",
    demoLink: "book a salon demo",
    demoAfter: " with our team.",
  },
  items: [
    {
      q: "What is an AI receptionist for salons and spas?",
      a: `${name} answers phone and chat 24/7, follows your services and stylist rules, and books appointments, without inventing pricing or policies.`,
    },
    {
      q: `Is ${name} a salon and spa answering service?`,
      a: "Yes. It answers calls and web chats while you are with a client, after hours and on days off, then books the visit instead of sending the caller to voicemail.",
    },
    {
      q: "How much does it cost? Is there a free trial?",
      a: "Plans are priced by included conversations a month, with a per-conversation overage rate on paid plans. See live plans and prices on the pricing page. Start with a free trial, no credit card required.",
    },
    {
      q: "Do you serve salons and spas in the US and Canada?",
      a: `Yes. ${name} is built for salons, spas, and beauty studios across the United States and Canada.`,
    },
    {
      q: "Is this salon booking software or just a chatbot?",
      a: `${name} answers phone and chat, handles spa appointment booking from your rules, and books into your connected calendar.`,
    },
    {
      q: "Can it book with specific stylists or therapists?",
      a: "Yes. Train it on providers, services, and availability rules; it books the right person and sends reminders.",
    },
    {
      q: "Does it replace our salon POS or booking app?",
      a: "It complements your stack by catching calls and chats and booking into Google Calendar or Outlook. Connect the calendars you already use.",
    },
    {
      q: "Will it invent pricing or policies?",
      a: "No. It answers from your approved content and booking rules only.",
    },
    {
      q: "How long does setup take?",
      a: "Most salons are live in under 10 minutes after connecting your site, services and calendar.",
    },
    {
      q: "Can it answer after hours?",
      a: "Yes. The AI answers 24/7 so evening and weekend inquiries still complete salon and spa booking.",
    },
    {
      q: "Can it answer calls while my hands are busy with a client?",
      a: "Yes. That is the main use. It picks up every call, answers common questions, and books or reschedules the appointment with the right stylist or therapist.",
    },
    {
      q: "Can it handle cancellations, no-shows and waitlist openings?",
      a: "Yes. It can reschedule, offer a freed slot to the next client, and follow your cancellation rules without making up policies.",
    },
  ],
};

export const salonsGuides = [
  { label: "Automated Appointment Reminder Software Reduces No-Shows", href: `${base}/blogs/automated-appointment-reminder-software-reduces-no-shows` },
  { label: "AI Appointment Scheduling Software", href: `${base}/blogs/ai-appointment-scheduling-software-automate-bookings-voice-chat-email` },
  { label: "Missed Call Text-Back for SMBs", href: `${base}/blogs/missed-call-text-back-smbs-recover-lost-leads-automatically` },
  { label: "Yoga Studios", href: `${base}/for/yoga-studios` },
  { label: "Fitness Trainers", href: `${base}/for/fitness-trainers` },
  { label: "See plans and pricing", href: `${base}/pricing` },
];

export const salonsClosing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "Stop sending new clients to the salon that answered first.",
  lead: `Join salons and spas using ${name} as their AI receptionist and salon answering service to fill more chairs around the clock.`,
  button: "Start free trial",
  note: {
    before: "Or ",
    link: "book a demo",
    after: " to see stylist-rule booking live.",
  },
};
