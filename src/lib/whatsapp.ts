/** Nomor WhatsApp Admin Jaxlab (dari brief) */
export const ADMIN_WHATSAPP = "628131536969";

export const PAYMENT_CONFIRMATION_MESSAGE =
  "Halo Admin Jaxlab, saya telah melakukan pembayaran untuk pesanan saya melalui website Jaxlab. Mohon bantuan untuk proses konfirmasi pesanan. Terima kasih.";

export function buildWhatsAppUrl(message: string, phone: string = ADMIN_WHATSAPP): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
