// Structured content for /compare, /compare/aptabook-vs-smith-ai, and /compare/aptabook-vs-rosie.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const compareHubMeta = {
  title: `Compare ${name} with Other AI Receptionists | ${name}`,
  description: `Compare ${name} with Smith.ai and Rosie. ${name} plans are priced by included conversations with live rates on the pricing page, a free trial, and setup in under 10 minutes.`,
};

export const compareHubData = {
  eyebrow: "Compare",
  titleBefore: `Compare ${name} with`,
  titleAccent: "other AI receptionists",
  lead: "Side-by-side plans, prices and features, with the date each price was checked.",
  intro: `${name} is an AI receptionist with live plan prices on the pricing page, a free trial, and setup in under 10 minutes. Pick a comparison below to see the plans and features side by side. Prices checked Dec 9, 2026.`,
  checks: [
    `${name} shows live pricing and a free trial`,
    "Answers calls, chat, email and WhatsApp; outbound AI calling sequences as a paid add-on",
    "Books into Google Calendar or Outlook",
    "Setup takes under 10 minutes",
  ],
  trialHref: `${base}/pricing`,
  demoHref: nav.demo.href,
  cards: [
    {
      slug: "aptabook-vs-smith-ai",
      href: `${base}/compare/aptabook-vs-smith-ai`,
      badge: "Checked Dec 9, 2026",
      title: `${name} vs Smith.ai`,
      competitorPrice: "Starter $300/mo · 30 calls",
      summary: `An AI receptionist with included conversations, next to a per-call AI receptionist that can hand the call to a person. Smith.ai Starter is $300 a month for 30 calls on their public pricing page.`,
      highlights: [
        "Conversation-based vs per-call billing",
        "Phone + website chat + email + WhatsApp vs voice + live backup",
        "Under 10 min setup & free trial vs 30-day money-back guarantee",
      ],
      ctaLabel: `Compare ${name} vs Smith.ai`,
    },
    {
      slug: "aptabook-vs-rosie",
      href: `${base}/compare/aptabook-vs-rosie`,
      badge: "Checked Dec 9, 2026",
      title: `${name} vs Rosie`,
      competitorPrice: "Professional $49/mo · Scale $149/mo",
      summary: "Two entry-level starting prices, with different billing: conversations and calendar booking, or minutes and a texted appointment link.",
      highlights: [
        "Direct calendar booking on every plan vs Scale ($149+)",
        "WhatsApp + email + 20+ languages vs English & Spanish",
        "Conversation allowance vs minute buckets",
      ],
      ctaLabel: `Compare ${name} vs Rosie`,
    },
  ],
  plansBanner: {
    eyebrow: "Pricing",
    titleBefore: `${name} plans:`,
    titleAccent: "one conversation allowance across channels",
    body: "A conversation counts the same on phone, chat, email or WhatsApp. Enterprise pricing is custom. Every plan starts with a free trial.",
    ctaLabel: "See live pricing",
    ctaHref: `${base}/pricing`,
  },
  faq: {
    eyebrow: "FAQs",
    title: "Before you compare",
    lead: "Quick answers before you switch.",
    help: {
      title: "Want a walkthrough on your number?",
      body: "Test real booking flows against your calendar during a free 15-day trial.",
      demoBefore: "Inspect all plans on ",
      demoLink: "See pricing",
      demoAfter: " before migrating.",
    },
    items: [
      {
        q: `Which AI receptionists does ${name} compare itself with?`,
        a: `${name} compares itself with Smith.ai and Rosie. Each comparison page shows the plans, prices and features side by side, with the date the prices were checked.`,
      },
      {
        q: `How much does ${name} cost?`,
        a: `${name} plan prices load live from billing on the pricing page, with a free trial and no credit card required.`,
      },
    ],
  },
  related: [
    { label: `${name} pricing`, href: `${base}/pricing` },
    { label: "Features", href: `${base}/features` },
    { label: "Best AI answering services", href: `${base}/blogs/best-ai-answering-services` },
    { label: "What an answering service costs", href: `${base}/blogs/how-much-does-an-answering-service-cost` },
  ],
  closing: {
    pill: "Free trial",
    title: `Try ${name} on your own number`,
    lead: "Start the free trial, or book a demo. Forwarding keeps the number you already use.",
    button: "Start free trial",
    note: {
      before: "Need setup details first? ",
      link: "See pricing",
      after: " or explore live channels.",
    },
  },
};

export interface ComparePageData {
  slug: string;
  meta: { title: string; description: string };
  competitorName: string;
  checkedDate: string;
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    lead: string;
    bullets: string[];
    intro: string;
  };
  bestFor: {
    subtitle: string;
    productItems: string[];
    competitorItems: string[];
  };
  featureTable: {
    note: string;
    rows: { feature: string; product: string; competitor: string }[];
  };
  pricingSection: {
    body: string;
    extraColHeader: string;
    plans: { plan: string; price: string; included: string; extra: string }[];
    footnote: string;
    volumeSubheading: string;
    volumeNote?: string;
    volumeRows: { calls: string; product: string; competitor: string }[];
  };
  choice: {
    titleBefore: string;
    titleAccent: string;
    chooseProduct: string[];
    chooseCompetitor: string[];
  };
  switching: {
    lead: string;
    steps: { num: string; title: string; body: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    lead: string;
    help: { title: string; body: string; demoBefore: string; demoLink: string; demoAfter: string };
    items: { q: string; a: string }[];
  };
  related: { label: string; href: string }[];
  closing: {
    pill: string;
    title: string;
    accent: string;
    lead: string;
    button: string;
    note: { before: string; link: string; after: string };
  };
}

export const smithComparison: ComparePageData = {
  slug: "aptabook-vs-smith-ai",
  meta: {
    title: `${name} vs Smith.ai: AI Receptionist Comparison`,
    description: `Compare ${name} with Smith.ai. ${name} has live plan prices on the pricing page and a free trial. Smith.ai Starter is $300 a month for 30 calls on their public pricing page. Checked Dec 9, 2026.`,
  },
  competitorName: "Smith.ai",
  checkedDate: "Prices checked Dec 9, 2026",
  hero: {
    eyebrow: "Compare",
    titleBefore: `${name} vs`,
    titleAccent: "Smith.ai",
    lead: "An AI receptionist with included conversations, next to a per-call AI receptionist that can hand the call to a person.",
    bullets: [
      `See live ${name} pricing and start a free trial`,
      "Smith.ai Starter is $300 a month for 30 calls on their public pricing page",
      "Porting an existing number depends on your market",
      `Setup takes under 10 minutes on ${name}`,
    ],
    intro: `${name} is an AI receptionist with live plan prices on the pricing page, a free trial, and setup in under 10 minutes. Smith.ai bills per call on its public pricing page: Starter is $300 a month for 30 calls. Prices checked Dec 9, 2026.`,
  },
  bestFor: {
    subtitle: `Smith.ai is an AI receptionist with live human backup. ${name} is fully automated booking across calls, chat, email and WhatsApp.`,
    productItems: [
      "Repeatable booking, where most calls follow the same path.",
      "Teams that want one price for phone, chat, email and WhatsApp.",
      "Businesses that want the visit on Google Calendar or Outlook.",
    ],
    competitorItems: [
      "Calls that need a person when the AI gets stuck.",
      "Trying real calls on a $0 plan before you pay.",
      "Shops already using Calendly, Clio or Zapier.",
    ],
  },
  featureTable: {
    note: "A minus mark or 'not stated' means the pricing page we checked does not state it. It is not a claim that the product cannot do it.",
    rows: [
      {
        feature: "Voice",
        product: "Answers calls 24/7",
        competitor: "24/7 AI call answering, with a North America-based receptionist as backup any time",
      },
      {
        feature: "Website chat",
        product: "Website chat",
        competitor: "Live chat support is help for Smith.ai customers, not a chat agent for your callers",
      },
      { feature: "Email", product: "Email", competitor: "not stated" },
      { feature: "WhatsApp", product: "WhatsApp on plans that list it", competitor: "not stated" },
      {
        feature: "Outbound AI calling campaigns",
        product: "Paid add-on: up to 3-step sequences, consented Excel lists, working hours and time zone, Do Not Call checks before every dial",
        competitor: "not stated",
      },
      { feature: "SMS", product: "not stated", competitor: "Custom SMS branding on Pro and above" },
      {
        feature: "Languages",
        product: "20+ languages in the US and Canada",
        competitor: "English and Spanish are in the page data. The visible pricing text does not state languages",
      },
      { feature: "24/7", product: "Yes", competitor: "Yes, including live backup day or night" },
      { feature: "Booking", product: "Books into Google Calendar or Outlook", competitor: "AI Scheduling (Calendly and more)" },
      { feature: "Human backup", product: "not stated", competitor: "Live receptionist backup any time, day or night" },
      {
        feature: "Integrations",
        product: `Google Calendar, Outlook, Microsoft 365, Zapier, Jobber, Mindbody, Google Meet, Gmail and Teams. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}).`,
        competitor: "Calendly and more, plus Clio, Zapier and more. Enterprise adds custom integrations",
      },
      { feature: "Trial", product: "free trial", competitor: "30-day money-back guarantee. No free plan listed on the public pricing page when checked" },
      { feature: "Contract", product: "not stated", competitor: "Month-to-month. 30 days' notice to cancel" },
      { feature: "Setup", product: "under 10 minutes", competitor: "not stated. Setup time is not stated on the public pricing page" },
      { feature: "Your number", product: "Call forwarding. Porting an existing number depends on your market.", competitor: "not stated" },
      { feature: "Healthcare", product: "HIPAA compliant", competitor: "not stated" },
      {
        feature: "Spam",
        product: "not stated",
        competitor: "Known spam is filtered and does not count. Up to 10% of calls can be removed from the bill",
      },
      { feature: "Billing", product: "Per conversation. Overage billed per conversation at your plan's rate on paid plans.", competitor: "Per call" },
    ],
  },
  pricingSection: {
    body: `${name} included usage and overage rates are shown on the pricing page. Competitor figures are from their public pricing pages on the date shown. Enterprise pricing is custom, and a conversation count for Enterprise is not stated. A conversation counts the same on phone, chat, email or WhatsApp. Past the included conversations, paid plans bill a per-conversation overage rate shown on the pricing page. Every plan starts with a free trial.`,
    extraColHeader: "Extra calls",
    plans: [
      {
        plan: `${name} plans`,
        price: "See live pricing",
        included: "Included conversations + per-conversation overage on paid plans",
        extra: "Live overage rates",
      },
      {
        plan: "Smith.ai Starter",
        price: "$300/mo for 30 calls",
        included: "30 calls. 1 free transfer destination",
        extra: "$11.50 per call over 30",
      },
      {
        plan: "Smith.ai Basic",
        price: "$810/mo for 90 calls",
        included: "90 calls. 2 free transfer destinations",
        extra: "$10.50 per call over 90",
      },
      {
        plan: "Smith.ai Pro",
        price: "$2,100/mo for 300 calls",
        included: "300 calls. 10 free transfer destinations",
        extra: "$8.50 per call over 300",
      },
      {
        plan: "Smith.ai Enterprise",
        price: "Custom",
        included: "Custom call volume and transfer destinations",
        extra: "Price adjusted to your needs",
      },
    ],
    footnote:
      "Smith.ai figures are from smith.ai/pricing, checked Dec 9, 2026. The public page lists Starter, Basic, Pro, and Enterprise with a toggle for AI-first, Hybrid, and Human-first. The dollar amounts above are the plan prices shown on that page when checked; separate AI-first-only dollar amounts were not printed as a distinct static list.",
    volumeSubheading: "What 100, 300 and 600 calls cost",
    volumeRows: [
      {
        calls: "100",
        product: `See live ${name} plans and conversation limits on the pricing page.`,
        competitor:
          "Basic is $810 for 90 calls, plus 10 overage calls at $10.50, which is $915. Starter at $300 for 30 would need 70 overage calls at $11.50 ($1,105 total).",
      },
      {
        calls: "300",
        product: `See live ${name} conversation limits on the pricing page.`,
        competitor: "Pro is $2,100/mo for 300 calls.",
      },
      {
        calls: "600",
        product: `See live ${name} conversation limits on the pricing page.`,
        competitor: "Pro covers 300 calls at $2,100, plus 300 overage calls at $8.50, which is $4,650. Enterprise is custom on the public pricing page.",
      },
    ],
  },
  choice: {
    titleBefore: "Choose with the",
    titleAccent: "call in mind",
    chooseProduct: [
      "Per-call pricing starts to hurt once volume rises.",
      "You want WhatsApp, website chat and email with the phone line.",
      "You want a free trial and setup in under 10 minutes.",
      "You need 20+ languages in the US and Canada, or a HIPAA compliant setup.",
    ],
    chooseCompetitor: [
      "A North America-based person should take over when the call gets hard.",
      "You want recordings, transcripts and summaries, and spam filtered before it counts.",
      "Calendly, Clio or Zapier is how scheduling and the CRM already work.",
      "Month-to-month billing with 30 days' notice to cancel is what you want.",
    ],
  },
  switching: {
    lead: `You keep your number. ${name} supports call forwarding. Porting an existing number depends on your market.`,
    steps: [
      { num: "1", title: "Start the trial", body: "Open the free trial. No credit card is required." },
      { num: "2", title: "Train it", body: `Point ${name} at your website and the facts callers ask for.` },
      { num: "3", title: "Forward your number", body: "Turn on call forwarding from the number you already use." },
      { num: "4", title: "Test it", body: "Place a test call, a chat and a WhatsApp message, and book a time." },
      { num: "5", title: "Go live", body: "Setup takes under 10 minutes once the calendar and hours are connected." },
    ],
  },
  faq: {
    eyebrow: "FAQs",
    title: "Questions before you switch",
    lead: "Quick answers before you switch.",
    help: {
      title: `Evaluating ${name} vs Smith.ai?`,
      body: "Test live calls and compare included conversations directly against your weekly volume.",
      demoBefore: "Check live rates on ",
      demoLink: "Pricing",
      demoAfter: " at any time.",
    },
    items: [
      {
        q: `Is ${name} cheaper than Smith.ai?`,
        a: `Smith.ai bills by included calls plus per-call overages on its public plans. ${name} bills by included conversations plus a per-conversation overage rate on paid plans. Compare live ${name} prices and overage on the pricing page; Smith.ai figures are from their public pricing page checked Dec 9, 2026.`,
      },
      {
        q: "Can I keep my phone number?",
        a: `Yes. ${name} supports call forwarding. Porting an existing number depends on your market. Smith.ai does not state porting or forwarding on the pricing page we checked. One phone number is included in every plan at no extra cost.`,
      },
      {
        q: "Does Smith.ai include WhatsApp?",
        a: `not stated. ${name} includes WhatsApp on plans that list it on the pricing page, along with calls, website chat and email.`,
      },
      {
        q: "Which languages are included?",
        a: `${name} supports 20+ languages in the US and Canada. Smith.ai lists English and Spanish in its page data. The visible pricing text does not state languages.`,
      },
      {
        q: "Is there a free trial?",
        a: `${name} includes a free trial. Smith.ai does not offer a trial. It has a Free plan with 25 calls, then $3.00 a call.`,
      },
      {
        q: "How long does setup take?",
        a: `${name} setup takes under 10 minutes. Smith.ai does not state a setup time. Pro includes dedicated onboarding, and Enterprise includes full-service setup.`,
      },
      {
        q: `Is ${name} HIPAA compliant?`,
        a: `Yes. ${name} is HIPAA compliant. Smith.ai does not state this on the pricing page we checked.`,
      },
    ],
  },
  related: [
    { label: `${name} pricing`, href: `${base}/pricing` },
    { label: "Features", href: `${base}/features` },
    { label: "WhatsApp agent", href: `${base}/whatsapp` },
    { label: `${name} vs Smith.ai on the blog`, href: `${base}/blogs/aptabook-vs-smith-ai-receptionist-comparison` },
    { label: "Best AI answering services", href: `${base}/blogs/best-ai-answering-services` },
    { label: "Law firms", href: `${base}/for/law-firms` },
  ],
  closing: {
    pill: "Free trial",
    title: `See ${name} on your own calls`,
    accent: "on your own calls",
    lead: "Start the free trial, or book a demo with the same button used across the site.",
    button: "Start free trial",
    note: {
      before: "Need plan details? Visit ",
      link: "See pricing",
      after: " for live conversation tiers.",
    },
  },
};

export const rosieComparison: ComparePageData = {
  slug: "aptabook-vs-rosie",
  meta: {
    title: `${name} vs Rosie: AI Receptionist Comparison`,
    description: `Compare ${name} and Rosie: conversations and calendar booking versus minutes and texted links. Free trial. Checked Dec 9, 2026.`,
  },
  competitorName: "Rosie",
  checkedDate: "Prices checked Dec 9, 2026",
  hero: {
    eyebrow: "Compare",
    titleBefore: `${name} vs`,
    titleAccent: "Rosie",
    lead: "Two entry-level starting prices, with different billing: conversations and calendar booking, or minutes and a texted appointment link.",
    bullets: [
      `See live ${name} pricing and start a free trial`,
      "Rosie Professional is $49/mo for 250 minutes",
      "Calendar booking on Rosie starts at $149",
      `Setup takes under 10 minutes on ${name}`,
    ],
    intro: `${name} answers calls, chat, email and WhatsApp, with live plan prices on the pricing page, a free trial, and setup in under 10 minutes. Rosie starts at $49 a month for 250 minutes and books on your calendar from the $149 Scale plan. Prices checked Dec 9, 2026.`,
  },
  bestFor: {
    subtitle: `Rosie is built for solo owners and small service businesses, and it trains from your website. ${name} books the appointment across calls, chat, email and WhatsApp.`,
    productItems: [
      "Booking onto Google Calendar or Outlook on plans that include calendar booking.",
      "WhatsApp, website chat and email alongside the phone.",
      "A conversation allowance instead of a minute bucket.",
    ],
    competitorItems: [
      "A fast start that scans your website and Google profile.",
      "English and Spanish on every call, plus phone apps.",
      "Owners who are fine texting an appointment link on an entry plan.",
    ],
  },
  featureTable: {
    note: "A minus mark or 'not stated' means the pricing page we checked does not state it.",
    rows: [
      { feature: "Voice", product: "Answers calls 24/7", competitor: "24/7, and it can handle more than one call at a time" },
      { feature: "Website chat", product: "Website chat", competitor: "Website chat widget, free with all plans" },
      { feature: "Email", product: "Email", competitor: "not stated" },
      { feature: "WhatsApp", product: "WhatsApp on plans that list it", competitor: "not stated" },
      {
        feature: "Outbound AI calling campaigns",
        product: "Paid add-on: up to 3-step sequences, consented Excel lists, working hours and time zone, Do Not Call checks before every dial",
        competitor: "not stated",
      },
      { feature: "Texts", product: "not stated", competitor: "Texts to callers on Scale and above. Website texting is $50 a month" },
      { feature: "Languages", product: "20+ languages in the US and Canada", competitor: "English and Spanish on every call" },
      { feature: "24/7", product: "Yes", competitor: "Yes" },
      {
        feature: "Booking",
        product: "Books into Google Calendar or Outlook on every plan",
        competitor: "Professional texts an appointment link. Direct calendar booking starts on Scale",
      },
      { feature: "Transfers", product: "not stated", competitor: "Warm and live transfers on Scale. Waterfall transfers on Growth" },
      {
        feature: "Integrations",
        product: `Google Calendar, Outlook, Microsoft 365, Zapier, Jobber, Mindbody, Google Meet, Gmail and Teams. HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}).`,
        competitor: "Zapier on every plan. Google Calendar and Calendly on Scale and above",
      },
      { feature: "Trial", product: "free trial", competitor: "7-day free trial. Cancel anytime" },
      { feature: "Setup", product: "under 10 minutes", competitor: "No time is stated. Rosie scans your website, then you confirm the details" },
      {
        feature: "Your number",
        product: "Call forwarding. Porting an existing number depends on your market.",
        competitor: "Keep your number with call forwarding, including after-hours or overflow forwarding",
      },
      { feature: "Apps", product: "not stated", competitor: "Native iOS and Android apps" },
      { feature: "Healthcare", product: "HIPAA compliant", competitor: "not stated" },
      { feature: "Billing", product: "Per conversation. Overage billed per conversation at your plan's rate.", competitor: "Per minute. Overage is not stated" },
    ],
  },
  pricingSection: {
    body: `${name} included usage and overage rates are shown on the pricing page. Competitor figures are from their public pricing pages on the date shown. Enterprise pricing is custom, and a conversation count for Enterprise is not stated. A conversation counts the same on phone, chat, email or WhatsApp. Past the included conversations, paid plans bill a per-conversation overage rate shown on the pricing page. Every plan starts with a free trial.`,
    extraColHeader: "Booking",
    plans: [
      {
        plan: `${name} plans`,
        price: "See live pricing",
        included: "Included conversations + per-conversation overage on paid plans",
        extra: "Calendar booking",
      },
      {
        plan: "Rosie Professional",
        price: "$49/mo",
        included: "250 minutes. 2 message scenarios",
        extra: "Appointment links by text",
      },
      {
        plan: "Rosie Scale",
        price: "$149/mo",
        included: "1,000 minutes. 5 scenarios",
        extra: "Books on your calendar. Warm and live transfers",
      },
      {
        plan: "Rosie Growth",
        price: "$299/mo",
        included: "2,000 minutes. Unlimited scenarios",
        extra: "Waterfall transfers and custom agent training",
      },
    ],
    footnote:
      "Rosie figures are per their pricing page, checked Dec 9, 2026. Pay annually and Rosie includes 2 months free. Website texting is $50 a month, with 25 conversations and $1 for each extra one. Overage on the minute plans is not stated.",
    volumeSubheading: "What 100, 300 and 600 calls cost",
    volumeNote: "Rosie does not state minutes per call, so a call-count total would be a guess. Those cells say not stated.",
    volumeRows: [
      {
        calls: "100",
        product: `See live ${name} plans and conversation limits on the pricing page.`,
        competitor: "not stated. Rosie bills minutes, and minutes per call are not stated. Professional includes 250 minutes.",
      },
      {
        calls: "300",
        product: `See live ${name} conversation limits on the pricing page.`,
        competitor: "not stated. Scale includes 1,000 minutes. A dollar total for 300 calls is not stated.",
      },
      {
        calls: "600",
        product: `See live ${name} conversation limits on the pricing page.`,
        competitor: "not stated. Growth includes 2,000 minutes. A dollar total for 600 calls is not stated.",
      },
    ],
  },
  choice: {
    titleBefore: "Choose with the",
    titleAccent: "booking in mind",
    chooseProduct: [
      "The appointment should land on the calendar during the conversation, see live pricing.",
      "You want WhatsApp as well as calls, chat and email.",
      "You want a free trial and setup in under 10 minutes.",
      "You need 20+ languages in the US and Canada, or a HIPAA compliant setup.",
    ],
    chooseCompetitor: [
      "You want it trained from your website, aimed at a solo or small service business.",
      "English and Spanish, call summaries and a phone app cover the job.",
      "A short trial and a texted booking link on an entry plan is enough.",
      "You will move to Scale at $149 when you want the calendar write and live transfers.",
    ],
  },
  switching: {
    lead: `You keep your number. ${name} supports call forwarding. Porting an existing number depends on your market.`,
    steps: [
      { num: "1", title: "Start the trial", body: "Open the free trial. No credit card is required." },
      { num: "2", title: "Train it", body: `Point ${name} at your website and the booking rules.` },
      { num: "3", title: "Forward your number", body: "Turn on call forwarding from the number you already publish." },
      { num: "4", title: "Test it", body: "Call, chat and message on WhatsApp, and book a time on the calendar." },
      { num: "5", title: "Go live", body: "Setup takes under 10 minutes once hours and a calendar are connected." },
    ],
  },
  faq: {
    eyebrow: "FAQs",
    title: "Questions before you switch",
    lead: "Quick answers before you switch.",
    help: {
      title: `Evaluating ${name} vs Rosie?`,
      body: "Compare conversation-based direct booking against minute-based answering.",
      demoBefore: "View live plan rates on ",
      demoLink: "Pricing",
      demoAfter: " before starting.",
    },
    items: [
      {
        q: "Are the entry plans the same on both?",
        a: `Both have an entry plan. ${name} books into Google Calendar or Outlook on its public plans; live conversation limits are on the pricing page. Rosie Professional includes 250 minutes and sends appointment links by text. Direct calendar booking on Rosie starts at Scale, $149 a month. Prices checked Dec 9, 2026.`,
      },
      {
        q: "Can I keep my phone number?",
        a: `Yes. ${name} supports call forwarding. Porting an existing number depends on your market. Rosie also says you can keep your number and set up call forwarding, including after-hours or overflow forwarding. One phone number is included in every plan at no extra cost.`,
      },
      {
        q: "Does Rosie include WhatsApp?",
        a: `not stated. ${name} includes WhatsApp on plans that list it on the pricing page. Rosie includes a website chat widget on every plan, and website texting is a $50 a month add-on.`,
      },
      {
        q: "Which languages are included?",
        a: `${name} supports 20+ languages in the US and Canada. Rosie includes English and Spanish on every call.`,
      },
      {
        q: "How long is the trial?",
        a: `${name} includes a free trial. Rosie includes a 7-day free trial, and you can cancel anytime.`,
      },
      {
        q: `How long does ${name} setup take?`,
        a: "Setup takes under 10 minutes. Rosie does not state a time. It scans your website, then you confirm the details.",
      },
      {
        q: `Is ${name} HIPAA compliant?`,
        a: `Yes. ${name} is HIPAA compliant. Rosie does not state this on the pricing page we checked.`,
      },
    ],
  },
  related: [
    { label: `${name} pricing`, href: `${base}/pricing` },
    { label: "Features", href: `${base}/features` },
    { label: "WhatsApp agent", href: `${base}/whatsapp` },
    { label: "Best AI answering services", href: `${base}/blogs/best-ai-answering-services` },
    { label: "What an answering service costs", href: `${base}/blogs/how-much-does-an-answering-service-cost` },
    { label: "Home services", href: `${base}/for/home-services` },
  ],
  closing: {
    pill: "Free trial",
    title: "Try the booking on your own number",
    accent: "on your own number",
    lead: "Start the free trial, or book a demo. Forwarding keeps the number you already use.",
    button: "Start free trial",
    note: {
      before: "Need plan details? Visit ",
      link: "See pricing",
      after: " for live conversation tiers.",
    },
  },
};
