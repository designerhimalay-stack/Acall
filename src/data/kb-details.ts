// Full multi-section guide content for all 14 /knowledge-base/[slug] routes.
import { brand } from "./brand";

const name = brand.name;

export interface KbSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface KbDetailContent {
  reviewedBy: string;
  updated: string;
  sections: KbSection[];
  relatedSlugs: string[];
}

export const kbDetails: Record<string, KbDetailContent> = {
  "go-live-checklist": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Start with the boring org facts",
        paragraphs: [
          "Finish signup, verify email, and set the organization timezone before you touch agents. Wrong timezone is still the #1 reason 'available' slots look insane to customers.",
          "Create locations next, even if you only have one. Call it 'Main office,' 'Downtown,' or 'Virtual.' Providers need somewhere to hang. Skipping this and fixing it after the first public booking is how confirmations go out with no address.",
          "Invite a second admin only after the first booking works end-to-end. Too many cooks during setup creates conflicting calendars. One person owns the first pass; everyone else reviews transcripts later.",
        ],
      },
      {
        heading: "Services and who delivers them",
        paragraphs: [
          "Add the services you actually sell, with durations that match the real visit, not the marketing promise. If a consult usually runs 50 minutes, don't publish 30.",
          "Add providers, map them to services and locations, then set weekly hours plus buffers. Empty hours = an agent that apologizes a lot. If you need 10 minutes to chart between visits, put that in the product.",
          "If one provider shouldn't take new patients, don't map that service to them. Routing follows your maps, not telepathy. Same for 'virtual only' services—encode it or the agent books the wrong chair.",
        ],
      },
      {
        heading: "Knowledge before channels",
        paragraphs: [
          "Crawl the live marketing site (page caps load from your plan on the pricing page). Skip staging URLs with fake prices.",
          "Upload the intake script or fee PDF your front desk already trusts. If it isn't written down, the agent will guess, and guessing is how you get angry callers.",
          "Skim a few indexed chunks after the crawl. Look for last year's fees and closed locations. Fix the source, then retrain. Prompt surgery will not override a PDF that still says $99.",
        ],
      },
      {
        heading: "Calendar, then one channel, then celebrate",
        paragraphs: [
          "Connect Google Calendar or Microsoft 365 and confirm busy blocks show up. Place a dummy busy event on the external calendar; if the agent still offers that slot, fix sync before you embed anything public.",
          "Embed chat on a hidden page first. Place a real test booking. Only then put the widget on the homepage. Phone and WhatsApp come after chat is trustworthy; parallel go-lives invent different answers about Saturday hours.",
          "When chat is clean for a few days, turn on the next channel. Keep a Friday habit of reading Conversations so early mistakes don't harden into 'how we always did it.'",
        ],
      },
    ],
    relatedSlugs: [
      "review-conversations",
      "train-website-and-documents",
      "embed-chat-widget",
      "inbound-voice-agent",
    ],
  },
  "train-website-and-documents": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Point the crawler at live public pages",
        paragraphs: [
          `Enter your root domain in Knowledge → Website. ${name} crawls public service, FAQ, pricing, and location pages up to your plan's page cap.`,
          "Avoid adding staging subdomains or faceted filter URLs that waste crawl slots on thin duplicate pages.",
        ],
      },
      {
        heading: "Upload authoritative intake PDFs",
        paragraphs: [
          "If your front desk relies on a fee schedule, pre-visit instructions, or insurance list inside PDF/DOCX files, upload those directly under Knowledge → Documents.",
          "When prices or holiday hours change, update or replace the uploaded document first so retrieved answers stay grounded.",
        ],
      },
      {
        heading: "Spot stale chunks before traffic sees them",
        paragraphs: [
          "Inspect sample retrieved passages inside Knowledge search after indexing. Remove archived offers or old branch addresses before launching public channels.",
        ],
      },
    ],
    relatedSlugs: ["go-live-checklist", "review-conversations", "embed-chat-widget", "connect-calendars"],
  },
  "embed-chat-widget": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Install the snippet cleanly",
        paragraphs: [
          "Copy your organization widget script from AI Agent → Chat and inject it right before the closing </body> tag—or via Google Tag Manager triggered on All Pages.",
        ],
      },
      {
        heading: "Check Content-Security-Policy (CSP) headers",
        paragraphs: [
          "Strict security headers can silently block third-party frames or scripts. Verify script-src, connect-src, and frame-src permit the widget host.",
        ],
      },
      {
        heading: "Mobile viewport & sticky bar check",
        paragraphs: [
          "Inspect the launcher corner at 375px and 320px widths so the chat bubble does not cover mobile click-to-call or sticky footer CTAs.",
        ],
      },
    ],
    relatedSlugs: ["go-live-checklist", "call-me-now-widget", "public-booking-page", "connect-calendars"],
  },
  "inbound-voice-agent": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Configure your included phone number",
        paragraphs: [
          `Every plan includes one business phone number at no extra cost. Forward overflow, after-hours, or direct traffic to your ${name} line.`,
        ],
      },
      {
        heading: "Keep greetings concise for natural turn-taking",
        paragraphs: [
          "Use two short sentences max: name your business and ask how you can help. Long disclaimers cause callers to speak over the opening prompt.",
        ],
      },
      {
        heading: "Set fallback and escalation rules",
        paragraphs: [
          "Define exact conditions that trigger a live transfer, a scheduled callback, or an emailed summary to your front desk.",
        ],
      },
    ],
    relatedSlugs: ["go-live-checklist", "call-me-now-widget", "connect-calendars", "outbound-sequences"],
  },
  "whatsapp-and-sms": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Verify plan eligibility and opt-in expectations",
        paragraphs: [
          "WhatsApp is available on supported plans, with WhatsApp fees passed through at cost and zero markup. Start with inbound reply & booking workflows.",
        ],
      },
      {
        heading: "Enforce honest quiet hours",
        paragraphs: [
          "Configure organization timezone and quiet hours before enabling reminders or unfinished-conversation nudges so messages never arrive late at night.",
        ],
      },
      {
        heading: "Test booking handoffs inside WhatsApp",
        paragraphs: [
          "Message your connected WhatsApp Business line from a separate test phone, pick a real service slot, and verify calendar write-back.",
        ],
      },
    ],
    relatedSlugs: ["automations-reminders-followups", "outbound-sequences", "connect-calendars", "review-conversations"],
  },
  "outbound-sequences": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Prepare a consented contact sheet",
        paragraphs: [
          "Upload your .xlsx contact list inside Outbound Sequences (available as a paid add-on on plans with voice after the free trial). Every uploaded contact requires documented opt-in consent.",
        ],
      },
      {
        heading: "Configure 1–3 steps and calling windows",
        paragraphs: [
          "Set wait delays between steps, local calling hours, and working days for the called party's timezone. Internal Do Not Call and STOP opt-out checks cancel pending dials automatically.",
        ],
      },
      {
        heading: "Review sequence delivery reports",
        paragraphs: [
          "Unanswered calls, voicemail drops, busy signals, and failed connects do not burn your conversation allowance.",
        ],
      },
    ],
    relatedSlugs: ["inbound-voice-agent", "whatsapp-and-sms", "automations-reminders-followups", "review-conversations"],
  },
  "call-me-now-widget": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Place Call Me Now near buying intent",
        paragraphs: [
          "Callback widgets convert strongest near service pricing comparisons, FAQ objection blocks, and consultation pages rather than competing inside every nav banner.",
        ],
      },
      {
        heading: "Verify voice script before publishing the widget",
        paragraphs: [
          "Because Call Me Now initiates an immediate outbound call from your agent, verify greeting pacing, time-zone hours, and calendar sync first.",
        ],
      },
    ],
    relatedSlugs: ["inbound-voice-agent", "embed-chat-widget", "go-live-checklist", "connect-calendars"],
  },
  "connect-calendars": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Authorize Google Calendar or Outlook via OAuth",
        paragraphs: [
          "Navigate to Integrations, authenticate with your Google Workspace or Microsoft 365 account, and select the target calendar feed for each provider.",
        ],
      },
      {
        heading: "Map each provider explicitly",
        paragraphs: [
          "Assign each calendar explicitly per staff member so busy personal or clinical holds block open time slots reliably across voice, chat, and WhatsApp.",
        ],
      },
      {
        heading: "Run the 5-minute dummy busy-event check",
        paragraphs: [
          "Add a temporary 30-minute hold for tomorrow on your external calendar, then ask your test agent for times tomorrow—confirm that window disappears immediately.",
        ],
      },
    ],
    relatedSlugs: ["multi-location-providers", "public-booking-page", "go-live-checklist", "crm-hubspot-zoho"],
  },
  "public-booking-page": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Publish your clean org booking URL",
        paragraphs: [
          "Grab your hosted booking URL from Settings → Booking Page for email signatures, Google Business profiles, and SMS reminders.",
        ],
      },
      {
        heading: "Keep intake forms short on mobile",
        paragraphs: [
          "Ask only for fields needed before arrival (name, contact, service choice). Let conversational chat answer preparation questions without bloating checkout fields.",
        ],
      },
    ],
    relatedSlugs: ["connect-calendars", "multi-location-providers", "embed-chat-widget", "go-live-checklist"],
  },
  "multi-location-providers": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Model physical offices and virtual rooms cleanly",
        paragraphs: [
          "Create each office address (or Virtual location with Google Meet / Microsoft Teams) before adding providers so confirmations include accurate arrival instructions.",
        ],
      },
      {
        heading: "Verify service-to-provider eligibility maps",
        paragraphs: [
          "Attach specific services and weekly availability per provider-location pair so pediatric or specialty slots never book onto the wrong chair.",
        ],
      },
    ],
    relatedSlugs: ["connect-calendars", "public-booking-page", "go-live-checklist", "review-conversations"],
  },
  "automations-reminders-followups": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Start with appointment reminders before nudges",
        paragraphs: [
          "Enable confirmation and 24-hour reminder automations first. Once no-shows drop, layer in polite follow-ups for unfinished chats or inquiries.",
        ],
      },
      {
        heading: "Guardrails for tone and quiet hours",
        paragraphs: [
          "Keep message cadence restrained and strictly scoped to daytime local windows so reminders feel helpful rather than automated.",
        ],
      },
    ],
    relatedSlugs: ["whatsapp-and-sms", "outbound-sequences", "review-conversations", "public-booking-page"],
  },
  "webhooks-and-http-tools": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Subscribe to booking lifecycle events",
        paragraphs: [
          "Register HTTPS webhook URLs for appointment.created, appointment.rescheduled, and lead.captured events to sync internal practice software or ERPs.",
        ],
      },
      {
        heading: "Verify signatures and isolate staging",
        paragraphs: [
          "Validate request HMAC headers on receipt and test JSON schemas against a staging URL before switching production traffic live.",
        ],
      },
    ],
    relatedSlugs: ["crm-hubspot-zoho", "connect-calendars", "go-live-checklist", "review-conversations"],
  },
  "crm-hubspot-zoho": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Understand one-way CRM sync behavior",
        paragraphs: [
          `On supported plans, HubSpot syncs Contacts and Appointments and Zoho CRM syncs Leads and Events one-way from ${name} into your CRM pipeline.`,
        ],
      },
      {
        heading: "Verify with a test conversation",
        paragraphs: [
          "Authorize via an admin profile, book a dummy appointment through chat or voice, and confirm contact properties and appointment notes arrive cleanly.",
        ],
      },
    ],
    relatedSlugs: ["webhooks-and-http-tools", "connect-calendars", "go-live-checklist", "review-conversations"],
  },
  "review-conversations": {
    reviewedBy: `Reviewed by ${name} product team`,
    updated: "2026-07-12",
    sections: [
      {
        heading: "Make Friday transcript review a 15-minute habit",
        paragraphs: [
          "Open Conversations once a week filtered by escalations or unbooked inquiries. Look for repeated caller phrasing your marketing site didn't explain clearly.",
        ],
      },
      {
        heading: "Fix source docs instead of stacking prompts",
        paragraphs: [
          "Updating the underlying website FAQ or PDF ensures every channel—phone, chat, email, and WhatsApp—learns the corrected policy permanently.",
        ],
      },
    ],
    relatedSlugs: ["go-live-checklist", "train-website-and-documents", "automations-reminders-followups", "inbound-voice-agent"],
  },
};
