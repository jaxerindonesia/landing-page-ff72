import { checkoutSchema } from "@/modules/checkout/actions";

/** Validasi form checkout ringkas di landing (pakai schema yang sama dengan /checkout) */
export function validateQuickCheckout(v: { name: string; wa: string }) {
  const name = checkoutSchema.shape.fullName.safeParse(v.name);
  const wa = checkoutSchema.shape.whatsapp.safeParse(v.wa);
  return {
    name: name.success ? undefined : name.error.issues[0]?.message,
    wa: wa.success ? undefined : wa.error.issues[0]?.message,
  };
}

/** /checkout?product=…&name=…&wa=…&address=…&method=… (diisi otomatis di halaman checkout) */
export function buildPrefilledCheckoutHref(
  offerSlug: string,
  v: { name: string; wa: string; address: string; method: "qris" | "bank_transfer" },
): string {
  const q = new URLSearchParams({ product: offerSlug, name: v.name.trim(), wa: v.wa.trim(), method: v.method });
  if (v.address.trim()) q.set("address", v.address.trim());
  return `/checkout?${q.toString()}`;
}
