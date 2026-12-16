// Structured content for /about, /privacy, and /terms.
import { brand } from "./brand";
import { nav } from "./nav";

const name = brand.name;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const aboutMeta = {
  title: `About ${name} | AI Receptionist Platform`,
  description: `${name} builds AI receptionists that answer calls, chats, email and WhatsApp 24/7, run outbound AI calling sequences, and book appointments for service businesses in the US and Canada.`,
};

export const aboutData = {
  eyebrow: "About us",
  titleBefore: `About`,
  titleAccent: name,
  lastUpdated: "Last updated: July 2026",
  lead: `${name} is an AI receptionist and appointment-booking platform that answers calls, web chats, email and WhatsApp messages 24/7, runs outbound AI calling campaigns, qualifies leads and books meetings into connected calendars for service businesses in the United States and Canada. It supports 20+ languages in the US and Canada.`,
  demoHref: nav.demo.href,
  trialHref: `${base}/pricing`,
  whatWeBuild: {
    eyebrow: "Platform",
    titleBefore: "What we",
    titleAccent: "build",
    lead: `${name} is an AI receptionist and appointment-booking platform for service businesses. Teams train one agent on their website and documents, then turn on the channels customers already use: website chat, phone, WhatsApp, and email (plan-dependent). Outbound AI calling sequences are available as a paid add-on on plans with voice.`,
    bullets: [
      "Answer after-hours calls and chats before leads hit voicemail",
      "Qualify visitors with your intake questions",
      "Book into Google Calendar or Microsoft 365 with live availability",
      "Run outbound calling sequences from consented Excel contact lists",
      "Keep reminders and follow-ups on the schedule you configure",
    ],
  },
  whereWeServe: {
    eyebrow: "Coverage",
    titleBefore: "Where we",
    titleAccent: "serve",
    body: "Production customers run in the United States and Canada. Voice and chat support 20+ languages, including English, Spanish, French, German, Hindi, Chinese, Japanese, Korean, Portuguese, Arabic, and more, with automatic language detection. One phone number is included in every plan at no extra cost. WhatsApp and messaging options still depend on your plan and what each market allows.",
    highlights: [
      { label: "Markets", value: "United States & Canada" },
      { label: "Languages", value: "20+ with auto-detection" },
      { label: "Included Line", value: "1 phone number per plan" },
      { label: "Headquarters", value: "OTS Solutions Inc · Dallas, TX" },
    ],
  },
  story: {
    eyebrow: "Why we started",
    titleBefore: "Built with front desks",
    titleAccent: "in mind",
    lead: `We started ${name} so owners and coordinators could stop choosing between the person in front of them and the caller on hold. Your team stays focused on in-person work while your callers still get a helpful answer and a booked time.`,
    missionEyebrow: "Mission",
    missionTitle: "Never lose a real customer to an unanswered phone.",
    missionBody:
      "Service businesses lose real revenue when nobody picks up after hours. Our mission is to make reliable intake and booking available around the clock without forcing teams to hire overnight staff or stitch together three separate vendors for chat, phone, and calendar.",
  },
  trust: {
    eyebrow: "Trust & privacy",
    titleBefore: "Built for real privacy",
    titleAccent: "and compliance",
    body: `${name} is HIPAA compliant: we encrypt traffic and sensitive fields and keep admin audit trails. Read our Privacy Policy and Terms of Service for details, or email support@aptacall.ai.`,
    links: [
      { label: "Privacy Policy", href: `${base}/privacy` },
      { label: "Terms of Service", href: `${base}/terms` },
      { label: "support@aptacall.ai", href: "mailto:support@aptacall.ai" },
    ],
  },
  closing: {
    pill: "Free 15-day trial",
    title: `See ${name} on your channels`,
    accent: "your channels",
    lead: "Start a free trial from pricing, or book a demo with our team.",
    button: "Start free trial",
    note: {
      before: "Explore platform ",
      link: "features",
      after: ` or read our FAQ before going live.`,
    },
  },
  related: [
    { label: "Features overview", href: `${base}/features` },
    { label: "FAQ", href: `${base}/faq` },
    { label: "Knowledge Base", href: `${base}/knowledge-base` },
    { label: "Privacy Policy", href: `${base}/privacy` },
    { label: "Terms of Service", href: `${base}/terms` },
  ],
};

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: { subheading: string; paragraphs: string[]; bullets?: string[] }[];
}

export interface LegalDocument {
  slug: string;
  meta: { title: string; description: string };
  eyebrow: string;
  titleBefore: string;
  titleAccent: string;
  lastUpdated: string;
  introNote: string;
  sections: LegalSection[];
  crossLink: { label: string; href: string; text: string };
}

export const privacyDocument: LegalDocument = {
  slug: "privacy",
  meta: {
    title: `Privacy Policy | ${name} AI Receptionist`,
    description: `How ${name} collects, uses, and protects personal data when you use our AI scheduling and customer engagement platform.`,
  },
  eyebrow: "Legal",
  titleBefore: "Privacy",
  titleAccent: "Policy",
  lastUpdated: "Last updated: June 2026",
  introNote: `${name} is a product of OTS Solutions Inc. This policy describes ${name}'s current practices. It is not a substitute for advice from your own counsel. Enterprise customers who need a DPA, BAA discussion, or outside-counsel review of this document can contact support@aptacall.ai.`,
  sections: [
    {
      id: "introduction",
      heading: "1. Introduction",
      paragraphs: [
        `${name} ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our AI-powered scheduling and customer engagement platform and related services (the "Service"). Please read this policy carefully.`,
      ],
    },
    {
      id: "information-we-collect",
      heading: "2. Information We Collect",
      paragraphs: ["We may collect information that you provide directly to us, including:"],
      bullets: [
        "Account information (name, email address, password, organization name)",
        "Business information (services, locations, providers, calendars)",
        "Customer and appointment data that you upload or that is generated through the Service",
        "Communications and support requests",
      ],
      subsections: [
        {
          subheading: "Automatic technical collection",
          paragraphs: [
            "We also automatically collect certain technical data, such as IP address, browser type, device information, and usage data when you access the Service.",
          ],
        },
      ],
    },
    {
      id: "how-we-use",
      heading: "3. How We Use Your Information",
      paragraphs: [
        "We use the information we collect to provide, maintain, and improve the Service; to process transactions; to send you administrative and product-related communications; to respond to your inquiries; to enforce our terms; and to comply with applicable law. We may also use aggregated or de-identified data for analytics and product improvement.",
      ],
    },
    {
      id: "information-sharing",
      heading: "4. Information Sharing and Disclosure",
      paragraphs: [
        "We do not sell your personal information. We may share your information with service providers who assist us in operating our business (e.g., hosting, analytics, telecommunications, customer support), with your consent, or when required by law. We require such providers to protect your information consistent with this policy and to use it only to perform services on our behalf.",
        "SMS and mobile messaging: We do not share, sell, rent, or otherwise provide your mobile phone number, SMS opt-in data, or messaging consent information to any third parties or affiliates for their own marketing or promotional purposes.",
      ],
    },
    {
      id: "sms-program",
      heading: "5. SMS Text Messaging Program",
      paragraphs: [
        `${name} enables service businesses using our platform to send and receive text messages with their customers for customer care and transactional purposes, such as answering questions, booking appointments, sending appointment confirmations, reminders, and related service updates.`,
        `If you choose to receive text messages from a business that uses ${name}, we and that business may collect and use your mobile phone number and message content to deliver and improve those messages. Message frequency varies depending on your interactions and the business's settings. Message and data rates may apply.`,
        "You may opt out of further text messages from a business at any time by replying STOP. For help, reply HELP or contact the business directly. After you opt out, we will send a one-time confirmation and no further marketing or non-essential messages will be sent unless you opt in again (for example, by texting START or initiating a new conversation).",
        "We do not share, sell, or otherwise provide your mobile phone number or messaging consent information to third parties or affiliates for marketing or promotional purposes. Carriers are not liable for delayed or undelivered messages.",
      ],
    },
    {
      id: "data-security",
      heading: "6. Data Security",
      paragraphs: [
        "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. Data is encrypted in transit and at rest. Access to personal data is limited to authorized personnel.",
      ],
    },
    {
      id: "data-retention",
      heading: "7. Data Retention",
      paragraphs: [
        "We retain your information for as long as your account is active or as needed to provide the Service and fulfill the purposes described in this policy. We may retain certain information as required by law or for legitimate business purposes.",
      ],
    },
    {
      id: "your-rights",
      heading: "8. Your Rights",
      paragraphs: [
        "Depending on your location, you may have rights to access, correct, delete, or port your personal information, or to object to or restrict certain processing. To exercise these rights, contact us at the details below. You may also unsubscribe from marketing emails at any time.",
        "EEA/UK (GDPR): Where GDPR applies, you may also have the right to withdraw consent, lodge a complaint with a supervisory authority, and request information about international transfers. We process personal data to perform our contract with you, to pursue legitimate interests in operating and securing the Service, and where required by law.",
        "California (CCPA/CPRA): California residents may request to know, delete, or correct personal information, and to opt out of certain sharing. We do not sell personal information as that term is commonly understood. To submit a request, email support@aptacall.ai.",
      ],
    },
    {
      id: "subprocessors",
      heading: "9. Subprocessors and third-party services",
      paragraphs: [
        `We use vetted service providers to operate ${name}. Categories include cloud hosting, databases and object storage, email and SMS delivery, telephony and messaging APIs, analytics, payment processing, and AI model providers used to generate agent responses. Providers process data only to deliver services to us and under contractual confidentiality and security obligations.`,
        "If you require a current subprocessors list for a security review or BAA discussion, contact support@aptacall.ai.",
      ],
    },
    {
      id: "international-transfers",
      heading: "10. International transfers and residency",
      paragraphs: [
        `${name} serves customers in the United States and Canada. Data may be processed in the United States or other regions where our providers operate. Where contracts require a specific residency option, we will confirm available regions before you put regulated data on a live channel.`,
      ],
    },
    {
      id: "children",
      heading: "11. Children",
      paragraphs: [
        "The Service is directed to businesses and is not intended for children under 16. We do not knowingly collect personal information from children. If you believe a child has provided us information, contact us so we can delete it.",
      ],
    },
    {
      id: "changes",
      heading: "12. Changes to this policy",
      paragraphs: [
        'We may update this Privacy Policy from time to time. We will post the revised policy and update the "Last updated" date. Material changes may also be communicated by email or in-product notice when appropriate.',
      ],
    },
    {
      id: "contact",
      heading: "13. Contact Us / Data Protection",
      paragraphs: [
        "Privacy and data-protection requests: support@aptacall.ai. Please include your organization name and the nature of your request so we can route it correctly.",
      ],
    },
  ],
  crossLink: {
    label: "Read Terms of Service",
    href: `${base}/terms`,
    text: "Review our Terms of Service covering subscriptions, conversation billing, and outbound calling consent.",
  },
};

export const termsDocument: LegalDocument = {
  slug: "terms",
  meta: {
    title: `Terms of Service | ${name} AI Receptionist`,
    description: `Terms governing use of the ${name} platform, including accounts, acceptable use, AI communications, and limitations of liability.`,
  },
  eyebrow: "Legal",
  titleBefore: "Terms of",
  titleAccent: "Service",
  lastUpdated: "Last updated: December 9, 2026",
  introNote: `${name} is a product of OTS Solutions Inc. These Terms govern use of ${name}. They are not a substitute for advice from your own counsel. For enterprise order forms, BAA requests, or a counsel review of these Terms, contact support@aptacall.ai.`,
  sections: [
    {
      id: "agreement",
      heading: "1. Agreement to Terms",
      paragraphs: [
        `By accessing or using the ${name} platform and related services ("Service"), you agree to be bound by these Terms of Service ("Terms"). If you are using the Service on behalf of an organization, you represent that you have the authority to bind that organization to these Terms.`,
      ],
    },
    {
      id: "description",
      heading: "2. Description of Service",
      paragraphs: [
        `${name} provides AI-powered scheduling, customer engagement, and related tools for service businesses. The Service may include chat and voice agents, calendar integration, knowledge base management, and other features as described on our website and in your plan.`,
      ],
    },
    {
      id: "account",
      heading: "3. Account and Registration",
      paragraphs: [
        "You must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account. You must notify us immediately of any unauthorized use.",
      ],
    },
    {
      id: "acceptable-use",
      heading: "4. Acceptable Use",
      paragraphs: ["You agree not to use the Service to:"],
      bullets: [
        "Violate any applicable law or regulation",
        "Infringe the intellectual property or other rights of any third party",
        "Transmit harmful, offensive, or illegal content",
        "Attempt to gain unauthorized access to the Service or related systems",
        "Interfere with or disrupt the integrity or performance of the Service",
        "Use AI agents to provide regulated professional advice (for example legal, medical, or investment advice) that your organization is not licensed to give, or to misrepresent that an AI response is a human professional",
        "Send unsolicited bulk messages or spam through chat, voice, WhatsApp, email, or SMS channels",
      ],
      subsections: [
        {
          subheading: "Enforcement",
          paragraphs: [
            "We may suspend or terminate your access if we reasonably believe you have violated these Terms or acceptable use.",
          ],
        },
      ],
    },
    {
      id: "sms-messaging",
      heading: "5. SMS Text Messaging",
      paragraphs: [
        `${name} provides tools that allow businesses using the Service to send and receive SMS/MMS messages with their customers for customer care and transactional purposes only (for example, appointment scheduling, confirmations, reminders, and responses to customer inquiries). By using SMS features, you agree to the following:`,
      ],
      bullets: [
        "You will obtain appropriate consent from each end user before sending them text messages, and you will maintain records of that consent where required by law.",
        `You will send only messages related to your legitimate business relationship with the recipient. You will not use ${name} for affiliate marketing, third-party lead generation, unsolicited promotional blasts, or any prohibited use case under applicable carrier or Twilio messaging policies.`,
        "You will honor opt-out requests promptly, including when a recipient replies STOP, and you will not message opted-out numbers except as permitted for a one-time opt-out confirmation.",
        "You will include required disclosures in your opt-in flows where applicable, including that message frequency varies and that message and data rates may apply.",
        "You will not share, sell, or provide end-user mobile numbers or messaging consent data to third parties or affiliates for marketing or promotional purposes.",
      ],
      subsections: [
        {
          subheading: "End-user consent paths",
          paragraphs: [
            `End users may consent to receive messages from your business by (1) texting your ${name}-provisioned business phone number to start a conversation, (2) providing their mobile number when booking an appointment through your public booking page and agreeing to receive appointment-related texts, or (3) other consent methods you implement in compliance with applicable law. Each business customer is responsible for ensuring its own opt-in practices meet carrier and regulatory requirements.`,
            "Recipients may reply HELP for assistance or STOP to unsubscribe. Message frequency varies. Message and data rates may apply. See our Privacy Policy for how we handle mobile information.",
          ],
        },
      ],
    },
    {
      id: "payment",
      heading: "6. Payment and Billing",
      paragraphs: [
        "Paid plans are subject to the pricing and billing terms presented at signup or in your account. Subscription fees and add-on fees are generally billed in advance for each billing period. Usage-based charges, including overage, are billed in arrears, after the usage occurs. You are responsible for any taxes applicable to your use of the Service. Refund policies are as stated at the time of purchase.",
      ],
    },
    {
      id: "conversations-overage",
      heading: "6A. Included Conversations and Overage",
      subsections: [
        {
          subheading: "6A.1 Included conversations",
          paragraphs: [
            "Each plan includes a set number of conversations per monthly usage period. The number for your plan is shown on our pricing page and in your account billing settings.",
          ],
        },
        {
          subheading: "6A.2 What counts as a conversation",
          paragraphs: [
            "A conversation is one AI-handled interaction with one contact on any channel your plan includes, such as a phone call, a website chat, an email thread or a WhatsApp conversation. A conversation counts the same on every channel. The following do not count as conversations: outbound calls that reach voicemail, are not answered, return a busy signal, or fail to connect. We may publish further detail on how conversations are counted in our help documentation, and that detail forms part of these Terms.",
          ],
        },
        {
          subheading: "6A.3 Overage on paid plans",
          paragraphs: [
            "If your paid plan allows overage and you use more conversations than your plan includes in a monthly usage period, the Service keeps working, and each additional conversation is charged at the overage rate for your plan. The overage rate is shown on our pricing page and in your account at the time the conversation occurs. Overage charges are billed in arrears, on a later invoice, to the payment method on file.",
          ],
        },
        {
          subheading: "6A.4 Plans without overage",
          paragraphs: [
            "If your plan does not include paid overage, the Service may stop handling new conversations once you reach your included amount for the monthly usage period, until the next monthly reset or until you change plans.",
          ],
        },
        {
          subheading: "6A.5 Free trials",
          paragraphs: [
            "During a free trial, you may use conversations up to the trial allowance. When the allowance is reached, the Service stops handling new conversations for the rest of the trial. No overage is charged during a free trial.",
          ],
        },
        {
          subheading: "6A.6 Monthly reset",
          paragraphs: [
            "Your included conversation count resets at the start of each monthly usage period. Unused conversations do not carry over to the next period and have no cash value.",
          ],
        },
        {
          subheading: "6A.7 Rate changes",
          paragraphs: [
            "We may change included amounts or overage rates. Changes apply from your next billing period after we give you notice through the Service, by email, or on our pricing page. If you do not agree, you may change or cancel your plan before the change takes effect.",
          ],
        },
      ],
    },
    {
      id: "outbound-ai-calling",
      heading: "6B. Outbound AI Calling (Outbound Sequences)",
      subsections: [
        {
          subheading: "6B.1 Add-on",
          paragraphs: [
            "Outbound sequences let your AI agent place outbound calls to contacts you provide. Outbound sequences are a paid monthly add-on, available only on plans that include voice and outbound calling, and are not available during a free trial. Outbound sequences may be used to call numbers in the United States and Canada. The add-on price and the number of active sequences allowed for your plan are shown on our pricing page and in your account. Outbound calls that connect count as conversations under section 6A.",
          ],
        },
        {
          subheading: "6B.2 Your consent warranty",
          paragraphs: [
            "For every phone number you upload or call through the Service, you represent and warrant that you have obtained, and can document, the prior express consent of the person called, and prior express written consent where the law requires it (for example, for calls that use an artificial or prerecorded voice to deliver marketing or that are made to mobile phones), as required by all laws that apply to the call. Confirming consent in the Service when you upload a list is your statement that this warranty is true for every contact on that list.",
          ],
        },
        {
          subheading: "6B.3 Telemarketing and Do Not Call laws",
          paragraphs: [
            "You are responsible for complying with all telemarketing, calling and do-not-call laws that apply to each call, including:",
            "(a) for calls to numbers in the United States: the Telephone Consumer Protection Act (47 U.S.C. 227) and its rules (47 C.F.R. 64.1200), the Telemarketing Sales Rule (16 C.F.R. Part 310), the National Do Not Call Registry, and any applicable state telemarketing laws and state do-not-call lists;",
            "(b) for calls to numbers in Canada: the Canadian Radio-television and Telecommunications Commission (CRTC) Unsolicited Telecommunications Rules, including the National Do Not Call List (National DNCL) Rules, the Telemarketing Rules and the Automatic Dialing and Announcing Device Rules, together with any registration, subscription and fee obligations those rules place on you as a telemarketer or client of a telemarketer, and any applicable provincial laws; and",
            "(c) in every case, your own internal do-not-call list.",
            "You must honor every opt-out or do-not-call request promptly and in any event within the time the law requires. The Service checks numbers against do-not-call data available to us at upload and before each dial. That data is your organization's internal do-not-call list in the Service, including numbers that have replied STOP and numbers you add. The Service does not check the U.S. National Do Not Call Registry, state lists or the Canadian National DNCL for you. You must scrub your lists against those registries before you upload them. These checks are a tool to help you; they do not replace your own compliance obligations, and we do not guarantee that they catch every restricted number.",
          ],
        },
        {
          subheading: "6B.4 Calling hours and pacing",
          paragraphs: [
            "You must set working days, calling hours and time zone for each sequence so that calls are placed only during hours permitted by law for the person being called. You are responsible for following time-of-day limits, call frequency limits and any other restrictions that apply in the called party's location, including federal, state, provincial and CRTC calling-hour rules. The Service applies the hours and time zone you set, but you remain responsible for setting them correctly.",
          ],
        },
        {
          subheading: "6B.5 Identification and content",
          paragraphs: [
            "Each outbound call must identify your business and its purpose as the law requires. You must not use outbound sequences for unlawful, deceptive, harassing or abusive calls, or for calls to emergency lines, healthcare facility patient lines, or other numbers the law protects, except as the law allows.",
          ],
        },
        {
          subheading: "6B.6 Sensitive and health information",
          paragraphs: [
            "Outbound calls are set up so that the AI agent verifies the contact's identity before asking for or discussing any sensitive or health information. You decide what information your sequences ask for or share, and you must not configure a sequence to disclose sensitive or health information before identity is verified. You remain solely responsible for your own legal and regulatory obligations for any sensitive or health information involved in your calls, including any healthcare privacy, professional or industry rules that apply to you.",
          ],
        },
        {
          subheading: "6B.7 Your lists and data",
          paragraphs: [
            "You are solely responsible for the contact lists you upload, including their accuracy, the source of each number, the consent records behind them, and keeping them up to date (including removing reassigned or disconnected numbers). You must keep consent and opt-out records for at least the period the law requires and provide them to us promptly on request.",
          ],
        },
        {
          subheading: "6B.8 Indemnity",
          paragraphs: [
            `You will defend, indemnify and hold harmless OTS Solutions Inc (${name}) and its officers, employees and agents from any claims, fines, penalties, damages and costs (including reasonable attorneys' fees) arising from calls placed through your outbound sequences, your contact lists, or your breach of this section.`,
          ],
        },
        {
          subheading: "6B.9 Monitoring, suspension and termination",
          paragraphs: [
            "We may monitor outbound activity for compliance. We may pause or cancel any sequence, suspend outbound calling, or suspend or terminate your account, with or without prior notice, if we reasonably believe you have violated this section or applicable law, if we receive complaints or carrier notices about your calls, or if your calling activity creates legal, regulatory or carrier risk for us or others. Fees already paid for the add-on are not refundable in that case, except where the law requires otherwise.",
          ],
        },
        {
          subheading: "6B.10 Opt-outs",
          paragraphs: [
            "When a contact opts out through the Service (for example, by replying STOP or when you add the number to your do-not-call list), the Service marks the number as do-not-call for your organization and cancels that contact's pending calls in your sequences. You must also record and honor opt-outs you receive any other way, including spoken requests during a call, by adding the number to your do-not-call list in the Service.",
          ],
        },
        {
          subheading: "6B.11 Not legal advice",
          paragraphs: [
            "Features of the Service, including consent prompts and do-not-call checks, do not constitute legal advice. You should consult your own counsel about the laws that apply to your calling.",
          ],
        },
      ],
    },
    {
      id: "ip",
      heading: "7. Intellectual Property",
      paragraphs: [
        "We retain all right, title, and interest in and to the Service, including all software, content, and materials we provide. You retain ownership of the data and content you submit to the Service. You grant us a limited license to use that content to provide and improve the Service.",
      ],
    },
    {
      id: "disclaimer",
      heading: "8. Disclaimer of Warranties",
      paragraphs: [
        'The Service is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that the Service will be uninterrupted, error-free, or secure. Your use of the Service is at your sole risk.',
      ],
    },
    {
      id: "liability",
      heading: "9. Limitation of Liability",
      paragraphs: [
        "To the maximum extent permitted by law, we and our affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or data, arising out of or related to your use of the Service. Our total liability shall not exceed the amount you paid us in the twelve months preceding the claim.",
      ],
    },
    {
      id: "changes",
      heading: "10. Changes",
      paragraphs: [
        'We may modify these Terms from time to time. We will notify you of material changes by posting the updated Terms and updating the "Last updated" date. Continued use of the Service after such changes constitutes acceptance of the revised Terms.',
      ],
    },
    {
      id: "sla",
      heading: "11. Service levels and support",
      paragraphs: [
        "We aim to keep the Service available for normal business use and monitor production continuously. Published marketing pages do not create a contractual SLA unless a separate written agreement says otherwise. Support is available at support@aptacall.ai. Response times vary by plan and severity.",
      ],
    },
    {
      id: "data-processing",
      heading: "12. Data processing",
      paragraphs: [
        "You are responsible for the content and customer data you submit to the Service and for obtaining any consents required to process that data. Our Privacy Policy describes how we handle personal information. For healthcare use cases that require a Business Associate Agreement, contact us before enabling channels that may handle protected health information.",
      ],
    },
    {
      id: "governing-law",
      heading: "13. Governing law and disputes",
      paragraphs: [
        "These Terms are governed by the laws of the State of Texas, USA, without regard to conflict-of-law rules, unless a written order form specifies otherwise. Courts located in Collin County, Texas will have exclusive jurisdiction over disputes arising from these Terms, except where applicable consumer law requires otherwise.",
      ],
    },
    {
      id: "contact",
      heading: "14. Contact",
      paragraphs: ["For questions about these Terms of Service, contact us at support@aptacall.ai."],
    },
  ],
  crossLink: {
    label: "Read Privacy Policy",
    href: `${base}/privacy`,
    text: "See how we handle data protection, encryption, subprocessors, GDPR, and CCPA/CPRA compliance.",
  },
};
