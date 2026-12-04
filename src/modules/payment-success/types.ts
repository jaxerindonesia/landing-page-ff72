export interface PaymentSuccessConfig {
  headline: string;
  subheadline: string;
  labels: {
    orderId: string;
    product: string;
    quantity: string;
    total: string;
    status: string;
    method: string;
    shipping: string;
  };
  statusText: { paid: string; pending: string };
  methodText: { qris: string; bank_transfer: string };
  confirmLabel: string;
  confirmHint: string;
  homeLabel: string;
  notFound: { title: string; body: string };
}
