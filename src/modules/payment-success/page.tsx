import { Suspense } from "react";
import { CheckoutShell } from "@/components/checkout/CheckoutShell";
import { PaymentSuccessClient } from "@/components/checkout/PaymentSuccessClient";
import { paymentSuccessConfig } from "./page.config";

export default function PaymentSuccessPage() {
  return (
    <CheckoutShell>
      <Suspense fallback={<div className="mx-auto h-[60vh] max-w-2xl animate-pulse bg-white/60" />}>
        <PaymentSuccessClient config={paymentSuccessConfig} />
      </Suspense>
    </CheckoutShell>
  );
}
