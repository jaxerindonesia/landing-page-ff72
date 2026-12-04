/**
 * Kalkulasi harga order. Semua angka dalam Rupiah (integer).
 */

/** TODO: konfirmasi aturan voucher (minimum belanja, maks. potongan, berlaku untuk bundling?) */
export const VOUCHERS = {
  extra15: {
    code: "WEB15",
    title: "Extra Discount 15%",
    description: "Potongan tambahan 15% dari subtotal.",
    percent: 15,
  },
  freeShipping: {
    code: "FREEONGKIR",
    title: "Free Shipping",
    description: "Gratis ongkos kirim ke seluruh Indonesia.",
    /** TODO: batas maksimal subsidi ongkir (null = gratis penuh) */
    maxCover: null as number | null,
  },
} as const;

/** TODO: ganti dengan ongkir real (API kurir / tabel per provinsi). Sementara flat. */
export const FLAT_SHIPPING_FEE = 25_000;

/** TODO: konfirmasi apakah kedua voucher boleh dipakai bersamaan */
export const VOUCHERS_STACKABLE = true;

export interface OrderInput {
  unitPrice: number;
  unitNormalPrice: number;
  quantity: number;
  extraDiscount: boolean;
  freeShipping: boolean;
  shippingFee?: number;
}

export interface OrderBreakdown {
  quantity: number;
  normalTotal: number;
  subtotal: number;
  productSavings: number;
  voucherDiscount: number;
  shippingFee: number;
  shippingDiscount: number;
  shippingTotal: number;
  total: number;
  totalSavings: number;
}

export function clampQuantity(qty: number): number {
  if (!Number.isFinite(qty)) return 1;
  return Math.min(10, Math.max(1, Math.round(qty)));
}

export function calculateOrder(input: OrderInput): OrderBreakdown {
  const quantity = clampQuantity(input.quantity);
  const normalTotal = input.unitNormalPrice * quantity;
  const subtotal = input.unitPrice * quantity;
  const productSavings = Math.max(0, normalTotal - subtotal);

  const voucherDiscount = input.extraDiscount
    ? Math.round((subtotal * VOUCHERS.extra15.percent) / 100)
    : 0;

  const shippingFee = input.shippingFee ?? FLAT_SHIPPING_FEE;
  const cap = VOUCHERS.freeShipping.maxCover;
  const shippingDiscount = input.freeShipping
    ? cap === null
      ? shippingFee
      : Math.min(cap, shippingFee)
    : 0;
  const shippingTotal = shippingFee - shippingDiscount;

  const total = subtotal - voucherDiscount + shippingTotal;

  return {
    quantity,
    normalTotal,
    subtotal,
    productSavings,
    voucherDiscount,
    shippingFee,
    shippingDiscount,
    shippingTotal,
    total,
    totalSavings: productSavings + voucherDiscount + shippingDiscount,
  };
}

export function discountPercent(normal: number, price: number): number {
  if (normal <= 0) return 0;
  return Math.round(((normal - price) / normal) * 100);
}
