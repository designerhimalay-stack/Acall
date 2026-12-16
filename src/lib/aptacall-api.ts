/**
 * AptaCall public API: one place for the base URL, the fetch helper and the mapping from
 * API records to what the pages render. Used at build time (pages are rendered from live
 * data, falling back to a committed snapshot) and in the browser (pricing refreshes itself
 * after load). Keep this module free of Astro-only imports so client scripts can use it.
 *
 * Base URL: set PUBLIC_APTACALL_API_URL to switch environments (beta is the default until
 * the live API allows this site's origin).
 */

export const API_BASE: string = (
  (import.meta.env.PUBLIC_APTACALL_API_URL as string | undefined) || "https://app.beta.aptacall.ai"
).replace(/\/$/, "");

export async function apiGet<T>(path: string, timeoutMs = 8000): Promise<T | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { Accept: "application/json" },
      signal: ctrl.signal,
    });
    // Unknown paths fall through to the app's HTML shell with a 200, so check the type too.
    if (!res.ok || !(res.headers.get("content-type") ?? "").includes("application/json")) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/* ------------------------------------------------------------------ Pricing */

export interface ApiBillingSettings {
  freeTrialDays: number;
  yearlyDiscountPercent: number;
  pricingAnchor?: string;
}

/** The fields of /api/billing-plans this site reads. -1 means unlimited. */
export interface ApiPlan {
  id: number;
  name: string;
  price: string;
  description: string | null;
  maxProviders: number;
  maxAppointments: number;
  maxLocations: number;
  maxServices: number;
  channelChat: boolean;
  channelEmail: boolean;
  channelVoice: boolean;
  channelOutbound: boolean;
  channelWhatsapp: boolean;
  outboundAddonPriceMonthlyCents: number;
  overagePricePerConversationCents: number;
  maxConversationsPerMonth: number;
  maxOutboundSequences: number;
  maxDocuments: number;
  maxWebsites: number;
  maxCrawlPages: number;
  knowledgeAutoRefreshEnabled: boolean;
  knowledgeAutoRefreshHours: number;
  knowledgeAutoRefreshOrgSetInterval: boolean;
  virtualAllowed: boolean;
  locationBasedRouting: boolean;
  customBranding: boolean;
  customAgentName: boolean;
  reEngagement: boolean;
  unfinishedFollowups: boolean;
  reminders: boolean;
  appointmentFeedback: boolean;
  bookingPage: boolean;
  integrationTools: boolean;
  integrationConnectors: boolean;
  isPublic?: boolean;
  isActive?: boolean;
  contactOnly: boolean;
  contactBookingPageUrl?: string | null;
  features?: string | string[] | null;
  sortOrder?: number;
}

export interface PlanCard {
  id: string;
  name: string;
  popular: boolean;
  monthlyPrice: string;
  yearlyTotal: string;
  yearlyMonthlyEq: string;
  yearlyStruck: string;
  trialLabel: string;
  desc: string;
  conversations: string;
  overage: string;
  channels: { label: string; included: boolean }[];
  features: string[];
  outboundNote: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface OutboundRate {
  plan: string;
  limit: string;
  price: string;
}

export interface MatrixGroup {
  group: string;
  rows: { label: string; values: string[] }[];
}

export interface PricingModel {
  discount: number;
  trialDays: number;
  plans: PlanCard[];
  outboundRates: OutboundRate[];
  matrix: MatrixGroup[];
}

/** The plan the page highlights. Signup links already default to it. */
const POPULAR_PLAN = "Silver";
const DEMO_FALLBACK =
  "https://aptabook.com/book/YWVmYWU5OGQ1NjE4N2I0MTM5M2JjNDMyNjAzMDQ1ZDA6NzVmMDBmZDA1YzcyNzg4MTQ5MmEzMWUwZWRlZWM0NjY6ODU5NzFk";

const money = (n: number) => {
  const r = Math.round(n * 100) / 100;
  return Number.isInteger(r) ? `$${r}` : `$${r.toFixed(2)}`;
};
const cents = (c: number) => money(c / 100);
const isCustom = (p: ApiPlan) => p.contactOnly || !/\d/.test(p.price);
const dollars = (p: ApiPlan) => parseFloat(p.price.replace(/[^0-9.]/g, "")) || 0;
const lim = (n: number) => (n < 0 ? "Unlimited" : String(n));
const count = (n: number, one: string, many: string) =>
  n < 0 ? `Unlimited ${many}` : `${n} ${n === 1 ? one : many}`;
const tick = (b: boolean) => (b ? "✓" : "—");

function extraFeatures(f: ApiPlan["features"]): string[] {
  if (!f) return [];
  if (Array.isArray(f)) return f.filter(Boolean);
  try {
    const parsed = JSON.parse(f);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string" && x.trim()) : [];
  } catch {
    return [];
  }
}

export function signupHref(planId: number | string) {
  return `${API_BASE}/signup?plan=${planId}&step=2`;
}

export function visiblePlans(plans: ApiPlan[]): ApiPlan[] {
  return plans
    .filter((p) => p.isActive !== false && p.isPublic !== false)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
}

export function buildPricing(rawPlans: ApiPlan[], settings: ApiBillingSettings): PricingModel {
  const discount = settings.yearlyDiscountPercent ?? 0;
  const trialDays = settings.freeTrialDays ?? 15;
  const keep = 1 - discount / 100;
  const plans = visiblePlans(rawPlans);

  const cards: PlanCard[] = plans.map((p) => {
    const custom = isCustom(p);
    const m = dollars(p);
    const features = [
      count(p.maxProviders, "provider", "providers"),
      count(p.maxLocations, "location", "locations"),
      count(p.maxServices, "service", "services"),
      ...(p.channelWhatsapp ? ["WhatsApp included"] : []),
      ...(p.reminders ? ["Appointment reminders"] : []),
      ...(p.appointmentFeedback ? ["Feedback surveys"] : []),
      ...(p.virtualAllowed ? ["Virtual appointments"] : []),
      ...(p.integrationTools && p.integrationConnectors
        ? ["Tools & connectors"]
        : p.integrationTools
          ? ["Tools (Custom actions for Agents)"]
          : []),
      ...(p.customBranding ? ["Custom branding"] : []),
      ...(p.bookingPage ? ["Booking page"] : []),
      ...extraFeatures(p.features),
    ];
    return {
      id: String(p.id),
      name: p.name,
      popular: p.name === POPULAR_PLAN,
      monthlyPrice: custom ? "Custom" : money(m),
      yearlyTotal: custom ? "Custom" : money(m * 12 * keep),
      yearlyMonthlyEq: custom ? "Annual custom terms" : `${money(m * keep)}/mo × 12`,
      yearlyStruck: custom || !discount ? "" : money(m * 12),
      trialLabel: custom ? "Tailored onboarding" : `Free ${trialDays}-day trial`,
      desc: p.description?.trim() || "",
      conversations:
        p.maxConversationsPerMonth < 0
          ? `${custom ? "Custom" : "Unlimited"} conversations / month`
          : `${p.maxConversationsPerMonth} conversations / month`,
      overage: custom ? "Custom volume rates" : `Overage ${cents(p.overagePricePerConversationCents)} / conversation`,
      channels: [
        { label: "Chat", included: p.channelChat },
        { label: "Voice", included: p.channelVoice },
        { label: "Email", included: p.channelEmail },
        { label: "WhatsApp", included: p.channelWhatsapp },
      ],
      features,
      outboundNote: !p.channelOutbound
        ? "No outbound add-on"
        : custom || p.outboundAddonPriceMonthlyCents === 0
          ? "Outbound add-on included"
          : "Outbound add-on available",
      ctaLabel: custom ? "Contact us" : "Start free trial",
      ctaHref: custom ? p.contactBookingPageUrl || DEMO_FALLBACK : signupHref(p.id),
    };
  });

  const outboundRates: OutboundRate[] = plans
    .filter((p) => p.channelOutbound)
    .map((p) => ({
      plan: p.name,
      limit: `${p.maxOutboundSequences < 0 ? "Unlimited" : p.maxOutboundSequences} active sequences`,
      price: p.outboundAddonPriceMonthlyCents === 0 ? "Included" : `+${cents(p.outboundAddonPriceMonthlyCents)}/mo`,
    }));

  const col = <T,>(fn: (p: ApiPlan, card: PlanCard) => T) => plans.map((p, i) => fn(p, cards[i]));
  const matrix: MatrixGroup[] = [
    {
      group: "Pricing",
      rows: [
        { label: "Monthly rate", values: col((p, c) => (isCustom(p) ? "Custom" : `${c.monthlyPrice}/month`)) },
        {
          label: discount ? `Yearly rate (Save ${discount}%)` : "Yearly rate",
          values: col((p, c) => (isCustom(p) ? "Custom" : `${c.yearlyTotal}/year`)),
        },
      ],
    },
    {
      group: "AI Channels",
      rows: [
        { label: "Chat (widget)", values: col((p) => tick(p.channelChat)) },
        { label: "Voice (AI phone)", values: col((p) => tick(p.channelVoice)) },
        { label: "Email", values: col((p) => tick(p.channelEmail)) },
        { label: "WhatsApp", values: col((p) => tick(p.channelWhatsapp)) },
      ],
    },
    {
      group: "Limits",
      rows: [
        { label: "Providers", values: col((p) => lim(p.maxProviders)) },
        { label: "Locations", values: col((p) => lim(p.maxLocations)) },
        { label: "Services", values: col((p) => lim(p.maxServices)) },
        { label: "Appointments / month", values: col((p) => lim(p.maxAppointments)) },
        {
          label: "Conversations / month",
          values: col((p) =>
            p.maxConversationsPerMonth < 0 ? (isCustom(p) ? "Custom" : "Unlimited") : String(p.maxConversationsPerMonth),
          ),
        },
        {
          label: "Overage / conversation",
          values: col((p) => (isCustom(p) ? "Custom" : `${cents(p.overagePricePerConversationCents)} / conversation`)),
        },
      ],
    },
    {
      group: "Outbound add-on",
      rows: [
        {
          label: "Outbound AI calling add-on",
          values: col((p) => {
            if (!p.channelOutbound) return "—";
            const seq = p.maxOutboundSequences < 0 ? "Unlimited sequences" : `${p.maxOutboundSequences} active sequences`;
            return p.outboundAddonPriceMonthlyCents === 0
              ? `Included · ${seq}`
              : `+${cents(p.outboundAddonPriceMonthlyCents)}/mo · ${seq}`;
          }),
        },
      ],
    },
    {
      group: "Knowledge",
      rows: [
        { label: "Documents", values: col((p) => lim(p.maxDocuments)) },
        { label: "Websites", values: col((p) => lim(p.maxWebsites)) },
        { label: "Crawl pages", values: col((p) => lim(p.maxCrawlPages)) },
        {
          label: "Auto refresh knowledge",
          values: col((p) =>
            !p.knowledgeAutoRefreshEnabled
              ? "—"
              : p.knowledgeAutoRefreshOrgSetInterval
                ? "By org (4–120 h)"
                : `Every ${p.knowledgeAutoRefreshHours}h`,
          ),
        },
      ],
    },
    {
      group: "Features",
      rows: [
        { label: "Virtual appointments", values: col((p) => tick(p.virtualAllowed)) },
        { label: "Reminders", values: col((p) => tick(p.reminders)) },
        { label: "Appointment feedback", values: col((p) => tick(p.appointmentFeedback)) },
        { label: "Follow-ups (unfinished)", values: col((p) => tick(p.unfinishedFollowups)) },
        { label: "Re-engagement campaigns", values: col((p) => tick(p.reEngagement)) },
        { label: "Custom agent name", values: col((p) => tick(p.customAgentName)) },
        { label: "Custom branding (logo)", values: col((p) => tick(p.customBranding)) },
        { label: "Location-based routing", values: col((p) => tick(p.locationBasedRouting)) },
        { label: "Booking page", values: col((p) => tick(p.bookingPage)) },
      ],
    },
    {
      group: "Integrations",
      rows: [
        { label: "Tools (Custom actions for Agents)", values: col((p) => tick(p.integrationTools)) },
        { label: "Connectors", values: col((p) => tick(p.integrationConnectors)) },
      ],
    },
  ];

  return { discount, trialDays, plans: cards, outboundRates, matrix };
}

export async function fetchPricingSource(): Promise<{ plans: ApiPlan[]; settings: ApiBillingSettings } | null> {
  const [plans, settings] = await Promise.all([
    apiGet<ApiPlan[]>("/api/billing-plans"),
    apiGet<ApiBillingSettings>("/api/public/billing-settings"),
  ]);
  if (!Array.isArray(plans) || visiblePlans(plans).length === 0 || !settings) return null;
  return { plans, settings };
}
