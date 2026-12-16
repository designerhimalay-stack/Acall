// /pricing copy. Plans, prices, limits and the comparison matrix come from the AptaCall API
// (/api/billing-plans + /api/public/billing-settings) at build time and again in the browser;
// pricing-snapshot.json is the last captured response, used when the API can't be reached.
import { brand } from "./brand";
import { nav } from "./nav";
import snapshot from "./pricing-snapshot.json";
import {
  buildPricing,
  fetchPricingSource,
  signupHref,
  type ApiBillingSettings,
  type ApiPlan,
  type PricingModel,
} from "@/lib/aptacall-api";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Signup with the highlighted plan (Silver, id 6) preselected. */
const defaultSignup = signupHref(6);

export const pricingMeta = {
  title: `Pricing | ${name} AI Receptionist Plans`,
  description: `Current plans and prices for AI voice, chat, email and WhatsApp with calendar booking. Add outbound calling sequences and start your 15-day free trial.`,
};

export const pricingLinks = {
  trial: defaultSignup,
  demo: nav.demo.href,
  features: `${base}/features`,
  outboundAnchor: `${base}/features#outbound`,
};

export const snapshotPricing = (): PricingModel =>
  buildPricing(snapshot.plans as unknown as ApiPlan[], snapshot.settings as ApiBillingSettings);

/** Live plans at build time; the committed snapshot if the API is unreachable. */
export async function loadPricing(): Promise<{ model: PricingModel; live: boolean }> {
  const src = await fetchPricingSource();
  if (src) return { model: buildPricing(src.plans, src.settings), live: true };
  return { model: snapshotPricing(), live: false };
}

export const pricingIntro = {
  eyebrow: "Transparent plans",
  titleBefore: "Simple pricing that scales with",
  titleAccent: "your call volume.",
  note: "No credit card required to start. Cancel anytime from billing settings.",
};

export const outboundAddon = {
  eyebrow: "Add-on",
  title: "Outbound sequences",
  subtitle: "Reach leads and past clients automatically. Your AI agent works the list, you get the bookings.",
  steps: [
    { num: "1", title: "AI call", body: "Calls the contact in your working hours and time zone" },
    { num: "2", title: "Follow-up call", body: "Tries again after your delay if there was no answer" },
    { num: "3", title: "Final attempt", body: "Last call after your delay, then the contact leaves the sequence" },
  ],
  waitLabel: "Wait (you set the delay)",
  compliance: [
    "Contact upload with consent",
    "Do Not Call checks before every dial",
  ],
  footnote: "Requires voice. Not available during the free trial.",
  linkLabel: "See how it works",
  linkHref: `${base}/features#outbound`,
};

export const billingNotes = {
  callout: (discount: number, trialDays: number) =>
    `${discount ? `Annual billing saves ${discount}%. ` : ""}Start with a ${trialDays}-day free trial; no credit card required.`,
  ctaLabel: "Start free trial with Silver",
  ctaHref: defaultSignup,
  bullets: [
    "A conversation counts the same on any channel your plan includes.",
    "One phone number is included in every plan at no extra cost.",
    `HubSpot and Zoho CRM integrations are available on supported plans (one-way sync from ${name}).`,
    "Paid plans keep working after the included conversations. Each extra conversation is billed at your plan's overage rate, shown on each plan card. Free trials stop at the trial limit. Voicemail, no-answer, busy and failed outbound calls don't count, and the count resets every month.",
  ],
};

export const pricingFaq = {
  eyebrow: "Pricing FAQ",
  title: "Questions about plans & billing.",
  lead: "Clear rules on free trials, conversation overages, WhatsApp availability, and outbound sequences.",
  help: {
    title: "Need a custom volume quote?",
    body: "Book a quick demo to match your locations and call volume.",
    demoBefore: "Want a walkthrough? ",
    demoLink: "Book a demo",
    demoAfter: " with our team.",
  },
  items: [
    {
      q: "How does the free trial work?",
      a: "Start a free trial with no credit card required. Conversations stop at the trial cap (no overage), and the outbound calling add-on is not available during the trial.",
    },
    {
      q: "What happens if I go over my conversations?",
      a: "On paid plans, each extra conversation is billed at the overage rate shown on that plan card. Trials stop at the conversation cap instead of billing overage.",
    },
    {
      q: "What counts as a conversation?",
      a: "A conversation counts the same on any channel your plan includes. Unanswered, voicemail, busy, and failed outbound calls do not count.",
    },
    {
      q: "What is the outbound calling add-on?",
      a: "A paid add-on for multi-step outbound AI call sequences on plans with voice. It is not available during the free trial; prices and sequence limits are on the plan cards and the outbound card above.",
    },
    {
      q: "Which plans include WhatsApp?",
      a: "WhatsApp is included only on plans that list it. Check the AI Channels section on each plan card above.",
    },
    {
      q: "Can I change or cancel my plan anytime?",
      a: "Yes. Change or cancel from your organization billing settings after you create an account.",
    },
    {
      q: "Do you offer Enterprise or custom plans?",
      a: "Custom and Enterprise options appear on the plan cards above when available. Use Contact us on that card to talk with us.",
    },
  ],
};

export const pricingClosing = {
  pill: "Get started",
  title: "Ready when your callers are",
  lead: "Your callers get answers when your team is busy. Start a free trial when you are ready.",
  button: "Start free trial",
  note: {
    before: "Or ",
    link: "book a demo",
    after: " to walk through plans with our team.",
  },
};
