import { Suspense } from "react";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";
import { CheckoutShell } from "@/components/checkout/CheckoutShell";
import { checkoutConfig } from "./page.config";

export default function CheckoutPage() {
  return (
    <CheckoutShell backLabel={checkoutConfig.backLabel}>
      <h1 className="display mb-8 text-4xl text-forest-deep md:text-5xl">{checkoutConfig.title}</h1>
      <Suspense fallback={<div className="h-[60vh] animate-pulse bg-white/60" />}>
        <CheckoutClient config={checkoutConfig} />
      </Suspense>
    </CheckoutShell>
  );
}
