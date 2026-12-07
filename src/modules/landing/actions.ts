import { DEFAULT_OFFER_SLUG, getOffer, offers, products, type Offer } from "@/data/products";
import { testimonials, videoTestimonials } from "@/data/testimonials";
import { calculateOrder } from "@/lib/pricing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { CtaConfig, CtaLink, RecommendedOffer } from "./types";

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

/** Produk satuan belum punya harga → order via WhatsApp admin dengan pesan otomatis */
export function buildProductWhatsAppUrl(productName: string): string {
  return buildWhatsAppUrl(`Halo Admin Jaxlab, saya mau order ${productName}.`);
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

/** Data paket untuk kartu rekomendasi di checker */
export function toRecommendedOffer(offer: Offer): RecommendedOffer {
  return {
    slug: offer.slug,
    name: offer.name,
    need: offer.need,
    image: offer.image,
    productNames: offer.productIds.map((id) => products[id].name),
    products: offer.productIds.map((id) => ({ id, name: products[id].name, image: products[id].image })),
    price: offer.price,
    normalPrice: offer.normalPrice,
    href: getCheckoutHref(offer.slug),
  };
}

/**
 * Rekomendasi paket dari sinyal yang dipilih (dalam urutan dipilih).
 * - 1 kebutuhan spesifik saja → paket itu utama, Complete Set sebagai alternatif.
 * - Sinyal umum (dipetakan ke Complete Set) atau ≥2 kebutuhan spesifik → Complete Set utama,
 *   paket spesifik sebagai alternatif.
 */
export function recommendOfferSlugs(
  selectedOfferSlugs: string[],
  mainSlug: string = DEFAULT_OFFER_SLUG,
  maxAlternatives = 2,
): { primary: string; alternatives: string[] } | null {
  if (selectedOfferSlugs.length === 0) return null;
  const unique = [...new Set(selectedOfferSlugs)];
  const specific = unique.filter((s) => s !== mainSlug);

  if (unique.length === 1 && specific.length === 1) {
    return { primary: specific[0], alternatives: [mainSlug] };
  }
  return { primary: mainSlug, alternatives: specific.slice(0, maxAlternatives) };
}

/** Produk di paket upgrade yang belum ada di paket dasar */
export function getExtraProductNames(base: RecommendedOffer, upgrade: RecommendedOffer): string[] {
  const have = new Set(base.products.map((p) => p.id));
  return upgrade.products.filter((p) => !have.has(p.id)).map((p) => p.name);
}

/** Gabungkan daftar nama: "A", "A dan B", "A, B, dan C" */
export function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join("");
  const last = names[names.length - 1];
  return `${names.slice(0, -1).join(", ")}${names.length > 2 ? "," : ""} dan ${last}`;
}
