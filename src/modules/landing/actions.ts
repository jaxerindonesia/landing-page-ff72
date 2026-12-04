import { getOffer, offers, type Offer } from "@/data/products";
import { testimonials, videoTestimonials } from "@/data/testimonials";
import { calculateOrder } from "@/lib/pricing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { CtaConfig, CtaLink } from "./types";

export { trackCtaClick } from "@/lib/tracking";

export const OFFER_ANCHOR = "#penawaran";

/** Semua tombol Beli Sekarang → langsung ke checkout produk/bundle terpilih */
export function getCheckoutHref(offerSlug: string): string {
  return `/checkout?product=${encodeURIComponent(offerSlug)}`;
}

export function resolveCta(cta: CtaConfig): CtaLink {
  return { label: cta.label, offerSlug: cta.offerSlug, href: getCheckoutHref(cta.offerSlug) };
}

export function buildOrderWhatsAppUrl(offer: Offer): string {
  return buildWhatsAppUrl(`Halo Admin Jaxlab, saya mau order ${offer.name}.`);
}

export function getOffersBySlugs(slugs: string[]): Offer[] {
  return slugs.map((s) => offers.find((o) => o.slug === s)).filter((o): o is Offer => Boolean(o));
}

export function pickTestimonials(ids: string[]) {
  return ids.map((id) => testimonials.find((t) => t.id === id)).filter((t) => t !== undefined);
}

export function pickVideos(ids: string[]) {
  return ids.map((id) => videoTestimonials.find((v) => v.id === id)).filter((v) => v !== undefined);
}

/** Estimasi harga setelah voucher 15% (tanpa ongkir, karena free ongkir) */
export function estimateWithVouchers(offerSlug: string): number | null {
  const offer = getOffer(offerSlug);
  if (offer.price === null || offer.normalPrice === null) return null;
  return calculateOrder({
    unitPrice: offer.price,
    unitNormalPrice: offer.normalPrice,
    quantity: 1,
    extraDiscount: true,
    freeShipping: true,
  }).total;
}
