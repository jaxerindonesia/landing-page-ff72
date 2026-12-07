import type { Offer, Product, ProductId } from "@/data/products";
import type { Testimonial, VideoTestimonial } from "@/data/testimonials";

export type { Offer, Product, ProductId, Testimonial, VideoTestimonial };

export type SectionKey =
  | "hero"
  | "challenges"
  | "awareness"
  | "earlyProof"
  | "causes"
  | "bodyBreak"
  | "introFF72"
  | "howItWorks"
  | "products"
  | "realPeople"
  | "bundles"
  | "moreFeedback"
  | "whyJaxlab"
  | "specialOffer"
  | "faq"
  | "closing";

/** CTA di config: cukup label + offer. Href disusun oleh actions.ts */
export interface CtaConfig {
  label: string;
  offerSlug: string;
}

/** CTA yang sudah di-resolve, siap dirender */
export interface CtaLink {
  label: string;
  href: string;
  offerSlug: string;
}

/** src null → render <Placeholder /> dengan label `placeholder` */
export interface ImageAsset {
  src: string | null;
  alt: string;
  placeholder?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export type BenefitIcon = "metabolism" | "energy" | "nutrition";

export interface Benefit {
  icon: BenefitIcon;
  label: string;
}

/** Judul dengan satu bagian italic hijau, mis. "Kenali" + "FF72" */
export interface SplitTitle {
  lead: string;
  highlight: string;
  tail?: string;
}

export interface AnnouncementContent {
  text: string;
  href: string;
}

export interface NavbarContent {
  logo: ImageAsset;
  links: NavLink[];
  cta: CtaConfig;
}

export interface HeroContent {
  title: SplitTitle;
  sub: string;
  benefits: Benefit[];
  cta: CtaConfig;
  talentImage: ImageAsset;
  priceCaption: string;
}

export interface ChallengesContent {
  title: SplitTitle;
  lead: string;
  items: { label: string; image: ImageAsset }[];
  more: string[];
  bannerTitle: string;
  cta: CtaConfig;
}

export interface StatItem {
  value: number | null;
  suffix?: string;
  decimals?: number;
  label: string;
  source: string | null;
}

/** Sinyal tubuh di checker + paket yang direkomendasikan bila dipilih */
export interface SignalCondition {
  label: string;
  offerSlug: string;
}

/** Data paket siap tampil di kartu rekomendasi */
export interface RecommendedOffer {
  slug: string;
  name: string;
  need: string;
  image: string;
  productNames: string[];
  products: { id: ProductId; name: string; image: string }[];
  price: number | null;
  normalPrice: number | null;
  href: string;
}

export interface AwarenessContent {
  title: SplitTitle;
  lead: string;
  stats: StatItem[];
  statsNote: string;
  checkerTitle: string;
  checkerHint: string;
  conditions: SignalCondition[];
  checkerResult: string;
  recommend: {
    title: string;
    primaryBadge: string;
    alsoTitle: string;
    ctaLabel: string;
    priceTbd: string;
    /** Ajakan upgrade ke Complete Set saat rekomendasi utama = paket spesifik */
    upgradeTitle: string;
    /** {bundle} = nama paket, {extra} = produk tambahan */
    upgradeText: string;
    note: string;
  };
  cta: CtaConfig;
}

export interface EarlyProofContent {
  title: SplitTitle;
  lead: string;
  videoIds: string[];
  testimonialIds: string[];
  moreLabel: string;
  moreHref: string;
  cta: CtaConfig;
}

export interface CausesContent {
  title: SplitTitle;
  lead: string;
  factors: { title: string; body: string }[];
  chainTitle: string;
  chain: string[];
  chainNote: string;
}

export interface BodyBreakContent {
  title: string;
  titleEn: string;
  paragraphs: string[];
  image: ImageAsset;
}

export interface QaItem {
  q: string;
  a: string;
}

export interface DoctorProfile {
  name: string;
  role: string;
  bio: string;
  photo: ImageAsset;
}

export interface IntroFF72Content {
  title: SplitTitle;
  lead: string;
  benefits: Benefit[];
  talentImage: ImageAsset;
  lineup: ProductId[];
  qa: QaItem[];
  doctor: DoctorProfile;
  video: VideoTestimonial;
  cta: CtaConfig;
}

export interface ScheduleSlot {
  time: string;
  icon: "sunrise" | "sun" | "moon";
  items: { productId: ProductId; dose: string }[];
}

export interface TutorialStep {
  icon: "prepare" | "schedule" | "repeat";
  title: string;
  body: string;
}

export interface HowItWorksContent {
  title: SplitTitle;
  lead: string;
  benefits: Benefit[];
  talentImage: ImageAsset;
  scheduleLabel: string;
  slots: ScheduleSlot[];
  draftNote: string;
  tutorialTitle: SplitTitle;
  tutorialImage: ImageAsset;
  steps: TutorialStep[];
  safety: { title: string; intro: string; items: string[] };
  consultNote: string;
  consultLabel: string;
}

export interface ProductsContent {
  title: SplitTitle;
  lead: string;
  productIds: ProductId[];
  usagePrefix: string;
  cta: CtaConfig;
}

export interface GalleryItem extends ImageAsset {
  caption: string;
}

export interface RealPeopleContent {
  title: SplitTitle;
  lead: string;
  gallery: GalleryItem[];
  videoIds: string[];
  cta: CtaConfig;
}

export interface BundlesContent {
  title: SplitTitle;
  lead: string;
  featuredSlug: string;
  featuredBadge: string;
  bundleSlugs: string[];
  /** Setelah bundle ke-n, sisipkan baris testimoni */
  testimonialRowAfter: number;
  testimonialIds: string[];
  pricePendingLabel: string;
  ctaLabel: string;
  disclaimer: string;
}

export interface MoreFeedbackContent {
  title: SplitTitle;
  featuredId: string;
  otherIds: string[];
  cta: CtaConfig;
}

export interface WhyJaxlabContent {
  title: SplitTitle;
  lead: string;
  points: { title: string; body: string }[];
  image: ImageAsset;
  certsTitle: string;
  certs: ImageAsset[];
  community: { logo: ImageAsset; text: string };
}

export interface SpecialOfferContent {
  title: string;
  sub: string;
  offerSlug: string;
  normalLabel: string;
  promoLabel: string;
  vouchers: { icon: "ticket" | "truck"; title: string; body: string }[];
  estimateLabel: string;
  cta: CtaConfig;
  checkout: {
    title: string;
    secureLabel: string;
    fields: { name: string; whatsapp: string; address: string };
    placeholders: { name: string; whatsapp: string; address: string };
    methods: { id: "qris" | "bank_transfer"; title: string; body: string }[];
    submitLabel: string;
  };
  help: { title: string; body: string; button: string };
  reviewId: string;
  trust: { icon: "original" | "natural" | "shipping" | "support"; label: string }[];
}

export interface FaqContent {
  title: SplitTitle;
  lead: string;
  items: QaItem[];
  contactLabel: string;
}

export interface ClosingContent {
  headlines: [string, string, string];
  body: string;
  image: ImageAsset;
  offerSlug: string;
  voucherChips: string[];
  cta: CtaConfig;
}

export type SocialPlatform = "instagram" | "tiktok" | "youtube";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface FooterContent {
  logo: ImageAsset;
  tagline: string;
  contactTitle: string;
  whatsappLabel: string;
  links: NavLink[];
  socialTitle: string;
  socials: SocialLink[];
  disclaimerTitle: string;
  disclaimer: string;
  copyright: string;
  /** Kredit tersembunyi: muncul saat logo footer diklik 3x */
  credits: { title: string; people: CreditPerson[] };
}

export interface CreditPerson {
  name: string;
  linkedin?: string;
  github?: string;
}

export interface PageConfig {
  brand: { name: string; tagline: string; campaign: string };
  whatsapp: { floatingLabel: string; orderMessage: string };
  stickyCta: CtaConfig & { title: string };
  announcement: AnnouncementContent;
  navbar: NavbarContent;
  sections: SectionKey[];
  hero: HeroContent;
  challenges: ChallengesContent;
  awareness: AwarenessContent;
  earlyProof: EarlyProofContent;
  causes: CausesContent;
  bodyBreak: BodyBreakContent;
  introFF72: IntroFF72Content;
  howItWorks: HowItWorksContent;
  products: ProductsContent;
  realPeople: RealPeopleContent;
  bundles: BundlesContent;
  moreFeedback: MoreFeedbackContent;
  whyJaxlab: WhyJaxlabContent;
  specialOffer: SpecialOfferContent;
  faq: FaqContent;
  closing: ClosingContent;
  footer: FooterContent;
}
