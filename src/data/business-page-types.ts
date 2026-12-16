import type { ImageMetadata } from "astro";

export interface BusinessComparisonCard {
  image: ImageMetadata;
  alt: string;
  objectPosition?: string;
  tag: string;
  title: string;
  items: string[];
}

export interface BusinessCapabilityCard {
  key: string;
  badge: string;
  title: string;
  body: string;
  rule: string;
  guardrail: string;
}

export interface BusinessPageConfig {
  slug: string;
  links: {
    trial: string;
    demo: string;
    features: string;
    integrations: string;
  };
  hero: {
    id: string;
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    lead: string;
    marketLine: string;
    proofLine?: string;
    actions: {
      trial: string;
      demo: string;
    };
    callMeTitle: string;
    checks: string[];
    visual: {
      image: ImageMetadata;
      alt: string;
      objectPosition?: string;
      topBadge: string;
      topIcon: string;
      statusBadge: string;
      cardTitle: string;
      cardSubtitle: string;
      cardBadge: string;
      leftTileLabel: string;
      leftTileValue: string;
      rightTileLabel: string;
      rightTileValue: string;
    };
  };
  directAnswer?: string;
  comparison: {
    id: string;
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    lead: string;
    before: BusinessComparisonCard;
    after: BusinessComparisonCard;
  };
  workflow: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    lead: string;
    steps: { num: string; title: string; body: string }[];
    illustrativeExample: {
      image: ImageMetadata;
      alt: string;
      objectPosition?: string;
      eyebrow: string;
      badge: string;
      text: string;
      flip?: boolean;
    };
  };
  capabilities: {
    id: string;
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    lead: string;
    ariaLabel: string;
    ruleLabel: string;
    guardrailLabel: string;
    items: BusinessCapabilityCard[];
  };
  action: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    outcomeBanner: {
      image: ImageMetadata;
      alt: string;
      objectPosition?: string;
      eyebrow: string;
      caption: string;
    };
    sampleCall: {
      title: string;
      subtitle: string;
      body: string;
      transcript: { at: string; speaker: string; text: string }[];
    };
    chatCard: {
      eyebrow: string;
      subtitle: string;
      body: string;
      transcript: { from: "visitor" | "ai"; text: string }[];
    };
    extraChecklist?: string[];
  };
  integrations: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    lead: string;
    note?: string;
    moreLabel: string;
    moreHref: string;
    items: { key: string; title: string }[];
  };
  scenarios: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    items: { quote: string; meta: string }[];
  };
  related: { label: string; href: string }[];
  outboundNote?: {
    before: string;
    linkLabel: string;
    linkHref: string;
    middle: string;
    pricingLabel: string;
    pricingHref: string;
    after: string;
  };
}
