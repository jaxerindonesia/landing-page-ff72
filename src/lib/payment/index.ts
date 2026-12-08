/**
 * Payment layer — saat ini MOCK / sandbox.
 * TODO: ganti `mockProvider` dengan payment gateway asli (mis. Midtrans / Xendit / DOKU)
 * yang membuat transaksi di server (route handler) dan memverifikasi pembayaran via webhook.
 */

export type PaymentMethod = "qris" | "bank_transfer";

export interface OrderCustomer {
  fullName: string;
  whatsapp: string;
  province: string;
  city: string;
  district: string;
  postalCode: string;
  address: string;
  notes?: string;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  offerSlug: string;
  offerName: string;
  quantity: number;
  total: number;
  method: PaymentMethod;
  status: "pending" | "paid";
  customer: OrderCustomer;
  vouchers: string[];
}

export interface PaymentProvider {
  createPayment(order: Omit<OrderRecord, "orderId" | "createdAt" | "status">): Promise<OrderRecord>;
  confirmPayment(orderId: string): Promise<OrderRecord | null>;
}

const STORAGE_KEY = "jaxlab:last-order";

function generateOrderId(): string {
  const d = new Date();
  const ymd = `${d.getFullYear() % 100}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `JXL-${ymd}-${rand}`;
}

function save(order: OrderRecord) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  window.dispatchEvent(new Event("jaxlab-order"));
}

export function readLastOrderRaw(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(STORAGE_KEY);
}

export function subscribeOrder(cb: () => void): () => void {
  window.addEventListener("jaxlab-order", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("jaxlab-order", cb);
    window.removeEventListener("storage", cb);
  };
}

/** Mock provider: menyimpan order di sessionStorage, tidak ada uang yang berpindah. */
export const mockProvider: PaymentProvider = {
  async createPayment(order) {
    const record: OrderRecord = {
      ...order,
      orderId: generateOrderId(),
      createdAt: new Date().toISOString(),
      status: "pending",
    };
    save(record);
    return record;
  },
  async confirmPayment(orderId) {
    const raw = readLastOrderRaw();
    if (!raw) return null;
    const order = JSON.parse(raw) as OrderRecord;
    if (order.orderId !== orderId) return null;
    const paid: OrderRecord = { ...order, status: "paid" };
    save(paid);
    return paid;
  },
};

export const paymentProvider: PaymentProvider = mockProvider;

/**
 * Info pembayaran yang ditampilkan ke pelanggan.
 * TODO: isi nomor rekening & QRIS resmi Jaxlab.
 */
export const paymentInfo = {
  bankAccounts: [
    { bank: "BCA", number: "—", holder: "PT Jaxlab (TODO)" },
    { bank: "Mandiri", number: "—", holder: "PT Jaxlab (TODO)" },
  ],
  qrisImage: "/assets/payment/qris-jaxlab.png" as string | null,
};
