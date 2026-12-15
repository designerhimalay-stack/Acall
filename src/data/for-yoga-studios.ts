// Copy and structured data for /for/yoga-studios.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const yogaMeta = {
  title: `Yoga Studio Answering Service & AI Receptionist | ${name}`,
  description: `AI receptionist for yoga studios. Answers calls and chats 24/7 while you teach, explains classes and intro offers from your content, and books students into your schedule.`,
};

export const yogaLinks = {
  trial: "#start",
  demo: nav.demo.href,
  features: `${base}/features`,
  integrations: `${base}/#integrations`,
  pricing: `${base}/pricing`,
};

export const yogaHero = {
  eyebrow: "For yoga studios & wellness spaces",
  titleBefore: "Yoga studio answering service and",
  titleAccent: "AI receptionist",
  lead: `${name} is an AI receptionist for yoga studios in the US and Canada. It answers calls and website chat 24/7 while you teach. It explains classes and intro offers from your content and books students into your schedule. It sets up in under 10 minutes. Start with a free trial and no credit card. Live plan prices are on the pricing page.`,
  marketLine: "Serving yoga, hot yoga and wellness studios across the US and Canada.",
  proofLine: "Studios fill intro classes and drop-ins after hours, without hiring a night front desk.",
  checks: [
    "Yoga studio answering after hours",
    "Books classes and intros into your schedule",
    "Answers membership questions from your content",
    "Free 15-day trial, no credit card · See live pricing",
  ],
  actions: { trial: "Start free trial", demo: "Book a demo", tryLive: "Try live AI" },
  callMeTitle: "Hear the studio booking agent yourself. Enter your number for a live call:",
  chatOverlay: [
    { from: "caller", text: "Hi, are you open Saturday?" },
    { from: "ai", text: "Yes! I can book you at 10 AM." },
    { from: "caller", text: "Tuesday works. Thank you!" },
  ],
};

export const yogaComparison = {
  eyebrow: "The empty-mat problem",
  titleBefore: "Students book with the studio",
  titleAccent: "that responds first.",
  lead: "Intro class interest, membership questions, and last-minute drop-ins happen when your front desk is closed. Yoga studio software that answers live keeps them on your schedule.",
  before: {
    tag: "The evening inquiry",
    title: "Voicemail doesn't fill yoga class scheduling gaps.",
    alt: "Quiet meditation deck when class booking calls go unanswered",
    items: [
      "After-hours callers interested in intro packs hit voicemail and try another studio.",
      "Instructors can't answer while teaching.",
      "Website visitors browse the schedule then leave without yoga booking.",
      "Staff spend mornings returning messages that could have booked overnight.",
    ],
  },
  after: {
    tag: `With ${name}`,
    title: "A front desk that never misses savasana.",
    alt: "Yoga studio downward dog practice with mats ready for class",
    items: [
      "Every call and chat is answered live, in seconds, around the clock.",
      "The AI uses your class schedule, packages, and studio FAQs.",
      "Yoga class scheduling and yoga booking land in your real calendar.",
      "You open to booked intros and drop-ins, not a pile of callbacks.",
    ],
  },
};

export const yogaWorkflow = {
  eyebrow: "How it works",
  titleBefore: "Your yoga studio software,",
  titleAccent: "live in minutes.",
  lead: "Three steps to an AI agent that answers, explains packages, and books classes like a trained front desk.",
  steps: [
    {
      num: "01",
      title: "Train on your studio",
      body: "Connect your website plus class types, schedule rules, packages, and FAQs. The AI answers from your content.",
    },
    {
      num: "02",
      title: "Answer every channel",
      body: "Get a dedicated number and embed chat so students reach your booking agent instantly, with no missed after-hours inquiries.",
    },
    {
      num: "03",
      title: "Schedule & book",
      body: "The agent checks availability and completes yoga booking with reminders to cut no-shows.",
    },
  ],
  illustrativeExample: {
    eyebrow: "Illustrative example",
    text: `A new student asks about beginner classes at 10 PM. ${name} answers and books her into Saturday's intro session.`,
    alt: "Smiling woman on the phone after a workout",
    badge: "10 PM inquiry -> Saturday intro booked",
  },
};

export const yogaClasses = {
  eyebrow: "Built for yoga & wellness",
  titleBefore: "Booking tuned to how",
  titleAccent: "studios fill mats.",
  lead: `From boutique yoga rooms to multi-style wellness centers, ${name} learns the class and membership questions that matter.`,
  categories: [
    {
      key: "vinyasa",
      title: "Vinyasa & Flow",
      body: "Book drop-ins and series into open class slots.",
      rule: "Checks class capacity and reserves single drop-ins or series seats without interrupting class.",
      note: "Never gives health or injury advice; directs medical modifications to your teachers.",
    },
    {
      key: "yin",
      title: "Yin & Restorative",
      body: "Help students find the right class and reserve a spot.",
      rule: "Matches beginner & low-impact inquiries from your published class descriptions.",
      note: "Explains prop & mat rental rules from your studio FAQ only.",
    },
    {
      key: "intro",
      title: "Intro Packs",
      body: "Capture first-time interest and schedule intro classes.",
      rule: "Shares approved intro offer terms, books the first class, and keeps payment in your studio checkout.",
      note: "Automated reminders help new students show up on Saturday morning.",
    },
    {
      key: "hot",
      title: "Hot / Power Yoga",
      body: "Answer heat and level questions from your FAQs and book.",
      rule: "Answers studio temperature, hydration, and level expectations directly from your published info.",
      note: "Offers alternate non-heated class slots when a heated class is full.",
    },
    {
      key: "private",
      title: "Private Sessions",
      body: "Qualify private requests and book with the right teacher.",
      rule: "Captures goals, group size, and schedule window; books 1:1 sessions into Google Calendar, Outlook, or Mindbody.",
      note: "Applies your studio's instructor-matching preferences.",
    },
    {
      key: "workshops",
      title: "Workshops & Events",
      body: "Share approved details and book workshop seats.",
      rule: "Answers sound-bath, breathwork, or weekend teacher workshop dates from your site content.",
      note: "Routes full classes to your next open session per studio rules.",
    },
  ],
};

export const yogaAction = {
  eyebrow: "See it in action",
  titleBefore: "Booking that fills the mat,",
  titleAccent: "without inventing studio policies.",
  sampleCall: {
    title: "Sample call",
    subtitle: "Beginner intro offer call",
    body: `Hear how ${name} answers mat & intro-pass questions and books a beginner class spot while teachers focus on class.`,
    transcript: [
      { at: "00:02", speaker: name, text: "Stillwater Yoga Studio. Looking to book a class or ask about our beginner intro pack?" },
      { at: "00:09", speaker: "Caller", text: "Hi! I've never taken yoga before—is there a beginner flow open Saturday morning?" },
      { at: "00:16", speaker: name, text: "Yes, our 10:00 AM Beginner Vinyasa Flow has spots open. Mats are available to rent at the front desk. Would you like me to reserve Saturday at 10 AM?" },
      { at: "00:25", speaker: "Caller", text: "Yes please! Put me down." },
      { at: "00:29", speaker: name, text: "Reserved for Saturday at 10:00 AM. You'll get a reminder text beforehand." },
    ],
  },
  outcomeBubble: {
    caption: "The class is on your schedule by morning, not lost to the studio that called back first.",
    alt: "Student in a yoga studio after booking a class",
  },
  chatCard: {
    eyebrow: "Chat Agent",
    subtitle: "Studio website",
    body: "A visitor browsing your schedule asks about memberships. Chat answers from your content, helps with yoga class scheduling, and books a drop-in or intro pack on the spot.",
    transcript: [
      { from: "caller", text: "What does your 14-day intro pass include, and is Thursday 6 PM Yin open?" },
      { from: "ai", text: "Our 14-day unlimited intro offer covers all regular mat classes for new local students (checkout stays in our studio system). Thursday at 6:00 PM Yin & Restorative has 4 mats left—shall I reserve one?" },
      { from: "caller", text: "Yes, reserve Thursday 6 PM!" },
      { from: "ai", text: "Booked for Thursday at 6:00 PM. See you on the mat!" },
    ],
  },
};

export const yogaIntegrations = {
  eyebrow: "Integrations",
  titleBefore: "Plugs into the calendars studios already use,",
  titleAccent: "plus Mindbody where connected.",
  lead: `Book into Google or Outlook, sync leads to HubSpot or Zoho, and connect Mindbody via Zapier or your existing workflow where available. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}).`,
  note: `Calendar sync is native on ${name} plans; Mindbody connectivity depends on your Mindbody setup and available connectors (including Zapier).`,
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
  ],
};

export const yogaScenarios = {
  eyebrow: "Illustrative scenarios",
  titleBefore: "How studios",
  titleAccent: `use ${name}.`,
  items: [
    {
      quote: "Intro-class interest used to die in voicemail. Now students book overnight.",
      meta: "Boutique yoga studio · yoga booking",
    },
    {
      quote: "Phone and chat actually schedule. The yoga studio software piece that was missing is in place.",
      meta: "Multi-style wellness center · yoga class scheduling",
    },
    {
      quote: `A staff member teaches all evening. ${name} is their front desk so staff can stay on the mat.`,
      meta: "Solo teacher studio · after-hours booking",
    },
  ],
};

export const yogaFaq = {
  eyebrow: "FAQs",
  title: "Questions yoga studios ask us.",
  lead: "Everything you need before turning on AI booking for your studio.",
  help: {
    title: "Still have questions?",
    body: "Contact us and we'll help you out.",
    demoBefore: "Want to hear it first? Use Call Me above or ",
    demoLink: "book a studio walkthrough",
    demoAfter: " with our team.",
  },
  items: [
    {
      q: "What is an AI receptionist for yoga studios?",
      a: `${name} answers phone and chat 24/7 and handles class and intro booking from your schedule rules, without inventing pricing or policies.`,
    },
    {
      q: `Is ${name} a yoga studio answering service?`,
      a: "Yes. It answers calls and chats for your studio 24/7, including while you teach, then books drop-ins, intro offers and private sessions from your schedule instead of sending students to voicemail.",
    },
    {
      q: "How much does it cost? Is there a free trial?",
      a: "Plans are priced by included conversations a month, with a per-conversation overage rate on paid plans. See live plans and prices on the pricing page. Start with a free trial, no credit card required.",
    },
    {
      q: "Do you serve yoga studios in the US and Canada?",
      a: `Yes. ${name} is built for yoga studios and wellness spaces across the United States and Canada.`,
    },
    {
      q: "Is this yoga studio software or just a chatbot?",
      a: `${name} answers phone and chat, handles yoga class scheduling from your rules, and completes yoga booking into your connected calendar.`,
    },
    {
      q: "Can it handle yoga class scheduling?",
      a: "Yes. Train it on your class types, capacity rules, and packages; it books available spots and sends reminders.",
    },
    {
      q: "Does it replace our membership platform?",
      a: "It complements your stack by catching calls and chats and booking into Google Calendar or Outlook. Connect the calendars you already use.",
    },
    {
      q: "Will it invent pricing or policies?",
      a: "No. It answers from your approved content and booking rules only.",
    },
    {
      q: "How long does setup take?",
      a: "Most yoga studios are live in under 10 minutes after connecting your site, services and calendar.",
    },
    {
      q: "Can it answer after hours?",
      a: "Yes. The AI answers 24/7 so evening and weekend inquiries still complete yoga booking.",
    },
    {
      q: "Will it give health or injury advice?",
      a: "No. It answers from your approved content and books classes. Health and injury questions stay with your teachers.",
    },
    {
      q: "Can I keep my studio number?",
      a: `Yes. You keep your number and forward calls to ${name}. Number porting is not needed.`,
    },
    {
      q: `Does ${name} work with Mindbody?`,
      a: `Yes. ${name} integrates with Mindbody for 1:1 appointments on supported plans. It also books into Google Calendar or Outlook. Other tools connect through Zapier.`,
    },
    {
      q: "Can it sell intro offers and class packs?",
      a: "It explains the intro offers and packs you approve and books the first class. Payment stays in your studio's existing checkout.",
    },
    {
      q: "Can it handle waitlists and full classes?",
      a: "When a class is full it offers the next open class or another time from your schedule, using your rules.",
    },
  ],
};

export const yogaGuides = [
  { label: "AI Appointment Scheduling: Conversational AI Replacing Traditional Booking", href: `${base}/blogs/ai-appointment-scheduling-conversational-ai-replacing-traditional-booking` },
  { label: "Automated Appointment Reminder Software Reduces No-Shows", href: `${base}/blogs/automated-appointment-reminder-software-reduces-no-shows` },
  { label: "Missed Call Text-Back for SMBs", href: `${base}/blogs/missed-call-text-back-smbs-recover-lost-leads-automatically` },
  { label: "Fitness Trainers", href: `${base}/for/fitness-trainers` },
  { label: "Salons & Spas", href: `${base}/for/salons-spas` },
  { label: "See plans and pricing", href: `${base}/pricing` },
];

export const yogaClosing = {
  pill: "Free 15-Day Trial. No Credit Card Required",
  title: "Stop sending new students to the studio that answered first.",
  lead: `Join yoga studios using ${name} as their AI receptionist and yoga studio answering service to fill more mats around the clock.`,
  button: "Start free trial",
  note: {
    before: "Or ",
    link: "book a demo",
    after: " to see class and intro scheduling live.",
  },
};
