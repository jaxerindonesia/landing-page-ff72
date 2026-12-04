import type { Metadata } from "next";
import type { PaymentSuccessConfig } from "./types";

export const pageMetadata: Metadata = {
  title: "Payment Successful",
  robots: { index: false, follow: false },
};

export const paymentSuccessConfig: PaymentSuccessConfig = {
  headline: "Payment Successful!",
  subheadline: "Terima kasih telah memilih Jaxlab sebagai bagian dari perjalanan sehatmu.",
  labels: {
    orderId: "Nomor pesanan",
    product: "Produk",
    quantity: "Jumlah",
    total: "Total pembayaran",
    status: "Status pembayaran",
    method: "Metode",
    shipping: "Informasi pengiriman",
  },
  statusText: { paid: "Pembayaran diterima — menunggu verifikasi admin", pending: "Menunggu pembayaran" },
  methodText: { qris: "QRIS", bank_transfer: "Transfer Bank" },
  confirmLabel: "Konfirmasi ke Admin Sekarang",
  confirmHint: "Kirim konfirmasi agar pesananmu segera diproses.",
  homeLabel: "Kembali ke beranda",
  notFound: {
    title: "Pesanan tidak ditemukan",
    body: "Detail pesanan tidak tersedia di perangkat ini. Silakan hubungi admin untuk konfirmasi.",
  },
};
