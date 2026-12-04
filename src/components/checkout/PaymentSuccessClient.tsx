"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { CheckCircle2 } from "lucide-react";
import { readLastOrderRaw, subscribeOrder } from "@/lib/payment";
import { track } from "@/lib/tracking";
import { formatRupiah } from "@/lib/utils";
import { WhatsAppGlyph } from "@/components/shared/FloatingWhatsApp";
import { getAdminConfirmationUrl, parseOrder } from "@/modules/payment-success/actions";
import type { PaymentSuccessConfig } from "@/modules/payment-success/types";

export function PaymentSuccessClient({ config }: { config: PaymentSuccessConfig }) {
  const params = useSearchParams();
  const raw = useSyncExternalStore(subscribeOrder, readLastOrderRaw, () => null);
  const stored = useMemo(() => parseOrder(raw), [raw]);
  const orderId = params.get("order");
  const order = stored && (!orderId || stored.orderId === orderId) ? stored : null;
  const tracked = useRef(false);

  useEffect(() => {
    if (order && order.status === "paid" && !tracked.current) {
      tracked.current = true;
      track("Purchase", { value: order.total, currency: "IDR", content_name: order.offerSlug });
    }
  }, [order]);

  const L = config.labels;
  const c = order?.customer;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="bg-forest px-6 py-12 text-center text-white md:px-12">
        <CheckCircle2 aria-hidden className="stamp mx-auto size-14 text-mint" strokeWidth={1.5} />
        <h1 className="display mt-6 text-4xl md:text-6xl">{config.headline}</h1>
        <p className="mx-auto mt-4 max-w-md text-base text-white/80 md:text-lg">{config.subheadline}</p>
      </div>

      <div className="bg-white p-6 md:p-10">
        {order ? (
          <dl className="divide-y divide-line text-sm">
            <Item label={L.orderId} value={<span className="font-mono font-semibold">{order.orderId}</span>} />
            <Item label={L.product} value={order.offerName} />
            <Item label={L.quantity} value={`${order.quantity}`} />
            <Item label={L.method} value={config.methodText[order.method]} />
            <Item label={L.total} value={<span className="display text-2xl text-forest-deep">{formatRupiah(order.total)}</span>} />
            <Item
              label={L.status}
              value={<span className="bg-mint-soft px-2 py-1 text-xs font-semibold text-forest">{config.statusText[order.status]}</span>}
            />
            {c && (
              <div className="py-4">
                <dt className="text-muted">{L.shipping}</dt>
                <dd className="mt-2 leading-relaxed text-ink">
                  <strong>{c.fullName}</strong> · {c.whatsapp}
                  <br />
                  {c.address}, {c.district}, {c.city}, {c.province} {c.postalCode}
                  {c.notes && <span className="mt-1 block text-muted">Catatan: {c.notes}</span>}
                </dd>
              </div>
            )}
          </dl>
        ) : (
          <div>
            <p className="display text-2xl text-forest-deep">{config.notFound.title}</p>
            <p className="mt-2 text-sm text-muted">{config.notFound.body}</p>
          </div>
        )}

        <a
          href={getAdminConfirmationUrl(order)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("Contact", { location: "payment_success" })}
          className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#1f8f4e] px-6 font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#17763f]"
        >
          <WhatsAppGlyph className="size-5" /> {config.confirmLabel}
        </a>
        <p className="mt-3 text-center text-xs text-muted">{config.confirmHint}</p>
        <Link href="/" className="mt-6 block text-center text-sm text-forest underline underline-offset-4">
          {config.homeLabel}
        </Link>
      </div>
    </div>
  );
}

function Item({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right text-ink">{value}</dd>
    </div>
  );
}
