import type { PaymentMethod } from "@/lib/payment";

export type { PaymentMethod };

export interface FieldConfig {
  name: CheckoutField;
  label: string;
  placeholder: string;
  type?: "text" | "tel" | "textarea" | "select";
  optional?: boolean;
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "tel";
  half?: boolean;
}

export type CheckoutField =
  | "fullName"
  | "whatsapp"
  | "province"
  | "city"
  | "district"
  | "postalCode"
  | "address"
  | "notes";

export type CheckoutValues = Record<CheckoutField, string>;

export interface PaymentMethodConfig {
  id: PaymentMethod;
  name: string;
  caption: string;
  steps: string[];
}

export interface CheckoutConfig {
  title: string;
  backLabel: string;
  summaryTitle: string;
  quantityLabel: string;
  labels: {
    normal: string;
    promo: string;
    savings: string;
    subtotal: string;
    shipping: string;
    voucher: string;
    shippingVoucher: string;
    total: string;
    free: string;
  };
  voucherTitle: string;
  claimLabel: string;
  claimedLabel: string;
  formTitle: string;
  fields: FieldConfig[];
  provinces: string[];
  paymentTitle: string;
  methods: PaymentMethodConfig[];
  submitLabel: string;
  priceMissing: { title: string; body: string; cta: string };
  payStep: { title: string; body: string; confirmLabel: string; sandboxNote: string; editLabel: string };
  trustNotes: string[];
}
