import type { OrderRecord } from "@/lib/payment";
import { PAYMENT_CONFIRMATION_MESSAGE, buildWhatsAppUrl } from "@/lib/whatsapp";

/** Tombol KONFIRMASI KE ADMIN SEKARANG → wa.me/628131536969 + template dari brief */
export function getAdminConfirmationUrl(order?: OrderRecord | null): string {
  // Template persis dari brief; nomor pesanan ditambahkan agar admin mudah mencocokkan.
  const message = order
    ? `${PAYMENT_CONFIRMATION_MESSAGE}\n\nNo. pesanan: ${order.orderId}`
    : PAYMENT_CONFIRMATION_MESSAGE;
  return buildWhatsAppUrl(message);
}

export function parseOrder(raw: string | null): OrderRecord | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as OrderRecord;
  } catch {
    return null;
  }
}
