export interface Clinic {
  name: string;
  subtitle: string;
  locationShort: string;
  locationArea: string;
  clinicLabel: string;
  founderName: string;
  founderCreds: string;
  founderRole: string;
  phone: string;
  phoneDisplay: string;
  phoneHref: string;
  phoneSecondary: string;
  phoneSecondaryDisplay: string;
  phoneSecondaryHref: string;
  whatsapp: string;
  whatsappHref: string;
  email: string;
  addressDisplay: string;
  googleMapsUrl: string;
  googleReviewUrl: string;
  hoursMorning: string;
  hoursEvening: string;
  hoursSunday: string;
  hoursSummary: string;
  shifts: string[];
  socialInstagram: string;
  socialFacebook: string;
  socialYoutube: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface IconCard {
  icon: string;
  title: string;
  desc: string;
}

export interface Service {
  slug: string;
  /** Long title used on the service page + nav dropdown */
  title: string;
  /** Title used in booking form, footer & cards (e.g. "FDM Therapy") */
  listTitle: string;
  shortTitle: string;
  /** One-line card blurb */
  short: string;
  eyebrow: string;
  image: string;
  heroImage: string;
  cardImage: string;
  bodyImage: string;
  metaTitle: string;
  metaDesc: string;
  summary: string;
  heroIntro: string;
  whatIs: string;
  howWorks: string;
  whoBenefits: string[];
  approach: string;
  whatExpect: string;
  related: string[];
  faqs: Faq[];
  // Editorial layout (osteopathy)
  layout?: string;
  heroTitle?: string;
  introImage?: string;
  expectImage?: string;
  whatIsTitle?: string;
  whatIsParagraphs?: string[];
  expectTitle?: string;
  expectItems?: string[];
  techniquesTitle?: string;
  techniquesSubtitle?: string;
  techniques?: IconCard[];
  benefitsTitle?: string;
  benefits?: IconCard[];
  quoteText?: string;
  quoteNote?: string;
  ctaLabel?: string;
}

export interface Condition {
  slug: string;
  kind: "general" | "sports";
  group: string;
  title: string;
  eyebrow: string;
  metaTitle: string;
  metaDesc: string;
  heroIntro: string;
  overview: string;
  concerns: string[];
  symptoms: string;
  factors: string;
  assessment: string;
  redFlags: string;
  services: string[];
  related: string[];
  faqs: Faq[];
  image: string;
  bodyImage: string;
}

export interface Review {
  author: string;
  rating: number;
  date: string;
  category?: string;
  tags?: string[];
  quote: string;
  source?: string;
}

/** Expanded patient-information content for a condition page (title/text pairs are [title, text]). */
export type RichItem = [string, string];
export interface RichBlock {
  heading: string;
  /** Optional eyebrow tag override for list cards. */
  eyebrow?: string;
  intro?: string;
  items?: RichItem[];
  bullets?: string[];
  steps?: string[];
  paragraphs?: string[];
  closing?: string[];
  note?: string;
}
export interface ConditionRich {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  heroIntro: string;
  heroAlt: string;
  ctaLabel: string;
  understanding: RichBlock;
  symptoms: RichBlock;
  factors: RichBlock;
  types: RichBlock;
  areas?: RichBlock;
  assessment: RichBlock;
  consider: RichBlock;
  safety: RichBlock;
  physio: RichBlock;
  sports?: RichBlock;
  everyday?: RichBlock;
  /** Optional step-by-step return-to-activity block (rendered after physiotherapy). */
  returnTo?: RichBlock;
  /** Render the sports section right after the assessment instead of after physiotherapy. */
  sportsAfterAssessment?: boolean;
  /** Render the FAQ section before the services section. */
  faqBeforeServices?: boolean;
  services: { heading: string; intro: string };
  faqs: Faq[];
  cta: { heading: string; text: string };
}

/** Rich, sport-specific content for a sports-injury condition page (injuries, movement demands, return-to-sport). */
export interface SportRich {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  heroIntro: string;
  heroAlt: string;
  ctaLabel: string;
  understanding: RichBlock;
  injuries: RichBlock;
  /** Render the injuries section after contributing factors instead of right after Understanding. */
  injuriesAfterFactors?: boolean;
  symptoms: RichBlock;
  factors: RichBlock;
  movements: RichBlock;
  assessment: RichBlock;
  /** Optional "when to seek an assessment" bullet card, shown after the assessment section. */
  consider?: RichBlock;
  safety: RichBlock;
  physio: RichBlock;
  returnToActivity: RichBlock;
  services: { heading: string; intro: string };
  faqs: Faq[];
  cta: { heading: string; text: string };
}
