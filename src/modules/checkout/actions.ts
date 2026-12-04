import { z } from "zod";
import type { Offer } from "@/data/products";
import { paymentProvider, type OrderRecord } from "@/lib/payment";
import { track } from "@/lib/tracking";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { CheckoutField, CheckoutValues, PaymentMethod } from "./types";

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(3, "Nama minimal 3 karakter"),
  whatsapp: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .pipe(z.string().regex(/^(\+62|62|0)8\d{7,12}$/, "Nomor WhatsApp tidak valid (contoh: 081234567890)")),
  province: z.string().min(1, "Pilih provinsi"),
  city: z.string().trim().min(2, "Kota/Kabupaten wajib diisi"),
  district: z.string().trim().min(2, "Kecamatan wajib diisi"),
  postalCode: z.string().trim().regex(/^\d{5}$/, "Kode pos harus 5 digit angka"),
  address: z.string().trim().min(10, "Alamat minimal 10 karakter"),
  notes: z.string().trim().max(200, "Catatan maksimal 200 karakter").optional(),
});

export type CheckoutErrors = Partial<Record<CheckoutField, string>>;

export const emptyValues: CheckoutValues = {
  fullName: "",
  whatsapp: "",
  province: "",
  city: "",
  district: "",
  postalCode: "",
  address: "",
  notes: "",
};

export function validateCheckout(values: CheckoutValues) {
  const result = checkoutSchema.safeParse(values);
  if (result.success) return { data: result.data, errors: {} as CheckoutErrors };
  const errors: CheckoutErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as CheckoutField;
    if (!errors[key]) errors[key] = issue.message;
  }
  return { data: null, errors };
}

export function validateField(name: CheckoutField, values: CheckoutValues): string | undefined {
  return validateCheckout(values).errors[name];
}

export async function submitOrder(params: {
  offer: Offer;
  quantity: number;
  total: number;
  method: PaymentMethod;
  vouchers: string[];
  customer: z.infer<typeof checkoutSchema>;
}): Promise<OrderRecord> {
  track("AddPaymentInfo", { content_name: params.offer.slug, value: params.total, currency: "IDR" });
  return paymentProvider.createPayment({
    offerSlug: params.offer.slug,
    offerName: params.offer.name,
    quantity: params.quantity,
    total: params.total,
    method: params.method,
    vouchers: params.vouchers,
    customer: params.customer,
  });
}

export async function confirmOrderPayment(orderId: string) {
  return paymentProvider.confirmPayment(orderId);
}

export function getSuccessHref(orderId: string) {
  return `/payment-success?order=${encodeURIComponent(orderId)}`;
}

export function buildBundleWhatsAppUrl(offer: Offer) {
  return buildWhatsAppUrl(`Halo Admin Jaxlab, saya mau order ${offer.name}. Mohon info harganya.`);
}
