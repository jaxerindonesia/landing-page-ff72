/**
 * Tracking helper: Meta Pixel, TikTok Pixel, GA4.
 * ID diambil dari env (lihat .env.example) — tidak ada ID yang di-hardcode.
 */

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, params?: Params) => void; page: () => void };
    gtag?: (...args: unknown[]) => void;
  }
}

export const trackingIds = {
  metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  tiktokPixel: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID ?? "",
  ga4: process.env.NEXT_PUBLIC_GA_ID ?? "",
};

/** Nama event standar per platform */
const EVENT_MAP = {
  InitiateCheckout: { meta: "InitiateCheckout", tiktok: "InitiateCheckout", ga: "begin_checkout" },
  AddPaymentInfo: { meta: "AddPaymentInfo", tiktok: "AddPaymentInfo", ga: "add_payment_info" },
  Purchase: { meta: "Purchase", tiktok: "CompletePayment", ga: "purchase" },
  Contact: { meta: "Contact", tiktok: "Contact", ga: "contact" },
  ViewContent: { meta: "ViewContent", tiktok: "ViewContent", ga: "view_item" },
} as const;

export type TrackEvent = keyof typeof EVENT_MAP;

export function track(event: TrackEvent, params: Params = {}): void {
  if (typeof window === "undefined") return;
  const names = EVENT_MAP[event];
  try {
    window.fbq?.("track", names.meta, params);
    window.ttq?.track(names.tiktok, params);
    window.gtag?.("event", names.ga, params);
  } catch {
    // tracking tidak boleh mengganggu UX
  }
}

/** Event custom untuk klik CTA (GA4: click_cta) */
export function trackCtaClick(location: string, offerSlug?: string): void {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", "click_cta", { location, offer: offerSlug });
    window.fbq?.("trackCustom", "ClickCTA", { location, offer: offerSlug });
  } catch {
    // ignore
  }
  track("InitiateCheckout", { content_name: offerSlug, location });
}
