// Centralized editorial cover photography for all 33 /blogs/[slug] articles + index hero.
import type { ImageMetadata } from "astro";

import blogAfterHoursPhone from "@/assets/photos/blogs/blog-after-hours-phone.webp";
import blogUnfinishedChat from "@/assets/photos/blogs/blog-unfinished-chat.jpg";
import blogLawIntake from "@/assets/photos/blogs/blog-law-intake.jpg";
import blogCalendarSync from "@/assets/photos/blogs/blog-calendar-sync.jpg";
import blogWebhooksCrm from "@/assets/photos/blogs/blog-webhooks-crm.jpg";
import blogCallMeNow from "@/assets/photos/blogs/blog-call-me-now.jpg";
import blogRealEstateSpeed from "@/assets/photos/blogs/blog-real-estate-speed.jpg";
import blogEditorialStudio from "@/assets/photos/blogs/blog-editorial-studio.jpg";

import clinicsAfter from "@/assets/photos/unique/clinics-after.jpg";
import clinicsStage from "@/assets/photos/unique/clinics-stage.jpg";
import industryClinic from "@/assets/photos/industry/clinic.jpg";
import vetAfter from "@/assets/photos/unique/vet-after.jpg";
import dentistAfter from "@/assets/photos/unique/dentist-after.jpg";
import lawAfter from "@/assets/photos/unique/law-after.jpg";
import answeringAttorney from "@/assets/photos/unique/answering-attorney.jpg";
import finReview from "@/assets/photos/unique/fin-review.jpg";
import insBooked from "@/assets/photos/unique/ins-booked.jpg";
import insCompare from "@/assets/photos/unique/ins-compare.jpg";
import reCelebrate from "@/assets/photos/unique/re-celebrate.jpg";
import hsPlumbing from "@/assets/photos/unique/hs-plumbing.jpg";
import hsTechReal from "@/assets/photos/unique/hs-tech-real.jpg";
import bookingHero from "@/assets/photos/unique/booking-hero.jpg";
import afterHoursHero from "@/assets/photos/unique/after-hours-hero.jpg";
import inboundCallHero from "@/assets/photos/unique/inbound-call-hero.jpg";
import compareHero from "@/assets/photos/unique/compare-hero.jpg";
import qualifyHero from "@/assets/photos/unique/qualify-hero.jpg";
import whatsappHero from "@/assets/photos/unique/whatsapp-hero.jpg";
import receptionDesk1 from "@/assets/photos/unique/reception-desk-1.jpg";
import callerGlasses from "@/assets/photos/work/caller-glasses.jpg";
import callerHomeOffice from "@/assets/photos/work/caller-home-office.jpg";

export interface BlogMediaEntry {
  image: ImageMetadata;
  alt: string;
}

export const blogIndexHeroMedia: BlogMediaEntry = {
  image: blogEditorialStudio,
  alt: "Product and operations team reviewing booking workflows and laptops in a bright editorial studio",
};

export const blogMediaBySlug: Record<string, BlogMediaEntry> = {
  // 7 Core /blogs posts
  "after-hours-ai-phone-booking": {
    image: blogAfterHoursPhone,
    alt: "Front-desk specialist answering a late phone call between dual monitors",
  },
  "unfinished-chat-follow-ups": {
    image: blogUnfinishedChat,
    alt: "Laptop screen displaying booking analytics curves and conversion trends on a desk",
  },
  "law-firm-intake-without-legal-advice": {
    image: blogLawIntake,
    alt: "Bronze scales of justice statue symbolizing disciplined legal intake boundaries",
  },
  "calendar-sync-ghost-slots": {
    image: blogCalendarSync,
    alt: "Monthly paper planner open next to coffee showing scheduled blocks and availability",
  },
  "webhooks-when-crm-isnt-enough": {
    image: blogWebhooksCrm,
    alt: "Connected server infrastructure wiring webhook events into downstream CRM endpoints",
  },
  "call-me-now-placement": {
    image: blogCallMeNow,
    alt: "Product ops team testing live callback flows together across laptops",
  },
  "real-estate-speed-to-lead": {
    image: blogRealEstateSpeed,
    alt: "House keys resting beside a scaled home model for rapid buyer inquiry follow-up",
  },

  // 26 Playbook & Industry Guides linked across /for/* and /compare/*
  "ai-answering-service-for-financial-advisors": {
    image: finReview,
    alt: "Financial advisory team reviewing client onboarding materials together",
  },
  "voice-ai-receptionist-business-guide-2026": {
    image: inboundCallHero,
    alt: "Business operator answering customer calls cleanly at the front desk",
  },
  "ai-receptionist-service-vs-human-receptionist-small-business-savings-2026": {
    image: compareHero,
    alt: "Operations leads comparing small business reception cost and coverage",
  },
  "ai-appointment-scheduling-software-automate-bookings-voice-chat-email": {
    image: bookingHero,
    alt: "Service professional confirming automated appointments across voice and chat",
  },
  "automated-appointment-reminder-software-reduces-no-shows": {
    image: whatsappHero,
    alt: "Messaging notification workflow sending confirmed appointment reminders",
  },
  "ai-appointment-scheduling-conversational-ai-replacing-traditional-booking": {
    image: callerHomeOffice,
    alt: "Client booking an appointment conversationally without rigid calendar links",
  },
  "ai-receptionist-for-plumbers-home-service-businesses": {
    image: hsPlumbing,
    alt: "Plumbing technician working under a residential sink while calls book automatically",
  },
  "emergency-call-answering-service-triage-urgent-calls": {
    image: hsTechReal,
    alt: "Service technician responding rapidly to prioritized after-hours dispatch calls",
  },
  "ai-agents-for-insurance-conversational-ai-closes-leads-2026": {
    image: insBooked,
    alt: "Insurance agency coordinator qualifying inbound quote calls",
  },
  "insurance-answering-services": {
    image: insCompare,
    alt: "Clients comparing insurance quotes and policy details at an agency desk",
  },
  "ai-receptionist-vs-answering-service-vs-ivr": {
    image: qualifyHero,
    alt: "Intake specialist comparing live conversational routing against static phone trees",
  },
  "real-estate-answering-services": {
    image: reCelebrate,
    alt: "Homeowners celebrating closing day after rapid buyer showing scheduling",
  },
  "auto-missed-call-text-back-smbs-recover-lost-revenue-2026": {
    image: afterHoursHero,
    alt: "Owner handling missed after-hours calls through automatic SMS recovery",
  },
  "ai-receptionist-vs-human-receptionist-smb-2026": {
    image: receptionDesk1,
    alt: "Front desk reception workflow balancing live staff and 24/7 AI coverage",
  },
  "ai-voice-agents-appointment-booking-24-7": {
    image: callerGlasses,
    alt: "Client speaking with a 24/7 voice booking agent from laptop workspace",
  },
  "missed-call-text-back-smbs-recover-lost-leads-automatically": {
    image: blogCallMeNow,
    alt: "Team collaborating on instant callback and SMS lead recovery workflows",
  },
  "aptabook-vs-smith-ai-receptionist-comparison": {
    image: compareHero,
    alt: "Side-by-side comparison of AI receptionist pricing and workflow control",
  },
  "best-ai-answering-services": {
    image: blogEditorialStudio,
    alt: "Editorial product evaluation of 24/7 AI answering services",
  },
  "how-much-does-an-answering-service-cost": {
    image: blogUnfinishedChat,
    alt: "Cost breakdown analytics for fixed monthly answering plans",
  },
  "hipaa-compliant-medical-answering-service-2026": {
    image: clinicsAfter,
    alt: "Clinic staff coordinator managing compliant patient intake on tablet",
  },
  "medical-answering-service-cost-2026": {
    image: industryClinic,
    alt: "Medical practice clinician consulting with a patient during office hours",
  },
  "ai-voice-agents-healthcare-appointment-booking": {
    image: clinicsStage,
    alt: "Provider speaking with a patient in a bright healthcare exam room",
  },
  "veterinary-answering-service": {
    image: vetAfter,
    alt: "Veterinary clinic team caring warmly for a pet at the practice",
  },
  "dental-answering-service": {
    image: dentistAfter,
    alt: "Smiling dental patient talking with a front-desk coordinator",
  },
  "ai-receptionist-for-law-firms": {
    image: lawAfter,
    alt: "Legal intake coordinator greeting a new prospective client in firm office",
  },
  "legal-answering-service-vs-legal-virtual-receptionist": {
    image: answeringAttorney,
    alt: "Attorney reviewing qualified client consultation briefs at legal desk",
  },
};

export const defaultBlogMedia: BlogMediaEntry = blogMediaBySlug["after-hours-ai-phone-booking"];

export function getBlogMedia(slug: string): BlogMediaEntry {
  return blogMediaBySlug[slug] ?? defaultBlogMedia;
}
