"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Building2, Loader2, Lock, Minus, Plus, QrCode, ShieldCheck, Truck } from "lucide-react";
import { getOffer, products } from "@/data/products";
import { paymentInfo } from "@/lib/payment";
import { VOUCHERS, calculateOrder, clampQuantity } from "@/lib/pricing";
import { cn, formatRupiah } from "@/lib/utils";
import {
  buildBundleWhatsAppUrl,
  confirmOrderPayment,
  emptyValues,
  getSuccessHref,
  submitOrder,
  validateCheckout,
  validateField,
  type CheckoutErrors,
} from "@/modules/checkout/actions";
import type { CheckoutConfig, CheckoutField, CheckoutValues, PaymentMethod } from "@/modules/checkout/types";
import type { OrderRecord } from "@/lib/payment";
import { Placeholder } from "@/components/shared/Placeholder";
import { VoucherCoupon } from "./VoucherCoupon";

const methodIcons = { qris: QrCode, bank_transfer: Building2 };

export function CheckoutClient({ config }: { config: CheckoutConfig }) {
  const params = useSearchParams();
  const router = useRouter();
  const offer = getOffer(params.get("product"));

  const [quantity, setQuantity] = useState(1);
  const [extraDiscount, setExtraDiscount] = useState(false);
  const [freeShipping, setFreeShipping] = useState(false);
  const [values, setValues] = useState<CheckoutValues>(() => ({
    ...emptyValues,
    fullName: params.get("name") ?? "",
    whatsapp: params.get("wa") ?? "",
    address: params.get("address") ?? "",
  }));
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [touched, setTouched] = useState<Partial<Record<CheckoutField, boolean>>>({});
  const [method, setMethod] = useState<PaymentMethod>(params.get("method") === "bank_transfer" ? "bank_transfer" : "qris");
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [busy, setBusy] = useState(false);

  const priced = offer.price !== null && offer.normalPrice !== null;
  const breakdown = useMemo(
    () =>
      calculateOrder({
        unitPrice: offer.price ?? 0,
        unitNormalPrice: offer.normalPrice ?? 0,
        quantity,
        extraDiscount,
        freeShipping,
      }),
    [offer.price, offer.normalPrice, quantity, extraDiscount, freeShipping],
  );

  const L = config.labels;
  const setField = (name: CheckoutField, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors((e) => ({ ...e, [name]: validateField(name, next) }));
  };
  const blurField = (name: CheckoutField) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((e) => ({ ...e, [name]: validateField(name, values) }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { data, errors: errs } = validateCheckout(values);
    setErrors(errs);
    setTouched(Object.fromEntries(config.fields.map((f) => [f.name, true])));
    if (!data) {
      const first = config.fields.find((f) => errs[f.name]);
      if (first) document.getElementById(`f-${first.name}`)?.focus();
      return;
    }
    setBusy(true);
    const vouchers = [extraDiscount && VOUCHERS.extra15.code, freeShipping && VOUCHERS.freeShipping.code].filter(Boolean) as string[];
    const record = await submitOrder({ offer, quantity: breakdown.quantity, total: breakdown.total, method, vouchers, customer: data });
    setOrder(record);
    setBusy(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function onConfirmPaid() {
    if (!order) return;
    setBusy(true);
    await confirmOrderPayment(order.orderId);
    router.push(getSuccessHref(order.orderId));
  }

  const summary = (
    <div className="bg-white p-5 md:p-7">
      <h2 className="eyebrow text-muted">{config.summaryTitle}</h2>
      <div className="mt-5 flex gap-4">
        <div className="relative size-24 shrink-0 bg-mint-soft md:size-28">
          <Image src={offer.image} alt={offer.name} fill sizes="112px" className="object-contain p-2" />
        </div>
        <div className="min-w-0">
          <p className="display text-xl text-forest-deep md:text-2xl">{offer.name}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {offer.productIds.map((id) => products[id].name).join(" · ")}
          </p>
          {priced && (
            <p className="mt-2 text-sm">
              <s className="text-muted">{formatRupiah(offer.normalPrice!)}</s>{" "}
              <strong className="text-forest-deep">{formatRupiah(offer.price!)}</strong>
            </p>
          )}
        </div>
      </div>

      {priced && (
        <>
          <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
            <span className="text-sm text-ink">{config.quantityLabel}</span>
            <div className="flex items-center border border-line">
              <button
                type="button"
                aria-label="Kurangi jumlah"
                disabled={!!order || quantity <= 1}
                onClick={() => setQuantity((q) => clampQuantity(q - 1))}
                className="flex size-11 items-center justify-center text-forest disabled:opacity-30"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-10 text-center font-semibold tabular-nums" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Tambah jumlah"
                disabled={!!order || quantity >= 10}
                onClick={() => setQuantity((q) => clampQuantity(q + 1))}
                className="flex size-11 items-center justify-center text-forest disabled:opacity-30"
              >
                <Plus className="size-4" />
              </button>
            </div>
          </div>

          <dl className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm">
            <Row label={L.normal} value={<s className="text-muted">{formatRupiah(breakdown.normalTotal)}</s>} />
            <Row label={L.promo} value={formatRupiah(breakdown.subtotal)} />
            <Row label={L.savings} value={<span className="text-sale">-{formatRupiah(breakdown.productSavings)}</span>} />
            <Row label={L.subtotal} value={formatRupiah(breakdown.subtotal)} strong />
            <Row label={L.shipping} value={formatRupiah(breakdown.shippingFee)} />
            {extraDiscount && <Row label={L.voucher} value={<span className="text-sale">-{formatRupiah(breakdown.voucherDiscount)}</span>} />}
            {freeShipping && <Row label={L.shippingVoucher} value={<span className="text-sale">-{formatRupiah(breakdown.shippingDiscount)}</span>} />}
          </dl>
          <div className="mt-5 flex items-end justify-between border-t-2 border-forest pt-4">
            <span className="text-sm font-semibold text-ink">{L.total}</span>
            <span className="display text-3xl text-forest-deep tabular-nums" aria-live="polite">
              {formatRupiah(breakdown.total)}
            </span>
          </div>
          {breakdown.totalSavings > 0 && (
            <p className="mt-2 text-right text-xs text-sale">Total hemat {formatRupiah(breakdown.totalSavings)}</p>
          )}
        </>
      )}
    </div>
  );

  // Paket tanpa harga → arahkan ke WhatsApp (TODO: isi harga bundling di src/data/products.ts)
  if (!priced) {
    return (
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">{summary}</div>
        <div className="bg-sky p-6 md:p-8 lg:col-span-5">
          <p className="display text-2xl text-forest-deep">{config.priceMissing.title}</p>
          <p className="mt-3 text-[15px] text-muted">{config.priceMissing.body}</p>
          <a
            href={buildBundleWhatsAppUrl(offer)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-sm font-semibold text-white"
          >
            {config.priceMissing.cta}
          </a>
        </div>
      </div>
    );
  }

  // Step 2: instruksi pembayaran
  if (order) {
    const m = config.methods.find((x) => x.id === order.method)!;
    return (
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="bg-white p-6 md:p-10 lg:col-span-7">
          <p className="eyebrow text-sage">No. pesanan {order.orderId}</p>
          <h2 className="display mt-3 text-3xl text-forest-deep md:text-4xl">{config.payStep.title}</h2>
          <p className="mt-3 text-[15px] text-muted">{config.payStep.body}</p>
          <p className="mt-6 text-sm text-muted">{L.total}</p>
          <p className="display text-5xl text-forest-deep">{formatRupiah(order.total)}</p>

          <div className="mt-8 border-t border-line pt-6">
            <p className="font-semibold text-ink">{m.name}</p>
            {order.method === "qris" ? (
              <div className={cn("relative mt-4 w-64", paymentInfo.qrisImage ? "aspect-[410/475] rounded-xl bg-white p-3 ring-1 ring-line" : "aspect-square w-56")}>
                {paymentInfo.qrisImage ? (
                  <Image src={paymentInfo.qrisImage} alt="Kode QRIS Jaxlab" fill sizes="256px" className="object-contain p-3" />
                ) : (
                  // TODO: QRIS resmi / QR dinamis dari payment gateway
                  <Placeholder label="Kode QRIS" hint="Akan dibuat otomatis oleh payment gateway" />
                )}
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {paymentInfo.bankAccounts.map((b) => (
                  <li key={b.bank} className="flex items-center justify-between py-3 text-sm">
                    <span className="font-semibold">{b.bank}</span>
                    <span className="text-right">
                      <span className="block font-mono">{b.number}</span>
                      <span className="text-xs text-muted">{b.holder}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <ol className="mt-6 space-y-2 text-sm text-ink">
              {m.steps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="font-semibold text-sage">{i + 1}.</span> {s}
                </li>
              ))}
            </ol>
          </div>

          <button
            type="button"
            onClick={onConfirmPaid}
            disabled={busy}
            className="mt-8 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-forest px-8 py-4 font-semibold uppercase tracking-wide text-white hover:bg-forest-deep disabled:opacity-60"
          >
            {busy && <Loader2 className="size-4 animate-spin" />} {config.payStep.confirmLabel}
          </button>
          <p className="mt-3 text-center text-xs text-muted">{config.payStep.sandboxNote}</p>
          <button type="button" onClick={() => setOrder(null)} className="mt-4 w-full text-sm text-forest underline underline-offset-4">
            {config.payStep.editLabel}
          </button>
        </div>
        <div className="lg:col-span-5">{summary}</div>
      </div>
    );
  }

  // Step 1: form
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="space-y-6 lg:sticky lg:top-6 lg:order-2 lg:col-span-5">
        {summary}
        <div className="bg-white p-5 md:p-7">
          <h2 className="eyebrow text-muted">{config.voucherTitle}</h2>
          <div className="mt-4 space-y-3">
            <VoucherCoupon
              code={VOUCHERS.extra15.code}
              title={VOUCHERS.extra15.title}
              description={VOUCHERS.extra15.description}
              claimed={extraDiscount}
              onClaim={() => setExtraDiscount(true)}
              claimLabel={config.claimLabel}
              claimedLabel={config.claimedLabel}
            />
            <VoucherCoupon
              code={VOUCHERS.freeShipping.code}
              title={VOUCHERS.freeShipping.title}
              description={VOUCHERS.freeShipping.description}
              claimed={freeShipping}
              onClaim={() => setFreeShipping(true)}
              claimLabel={config.claimLabel}
              claimedLabel={config.claimedLabel}
            />
          </div>
        </div>
      </div>

      <div className="space-y-6 lg:order-1 lg:col-span-7">
        <fieldset className="bg-white p-5 md:p-8">
          <legend className="sr-only">{config.formTitle}</legend>
          <h2 className="display text-2xl text-forest-deep md:text-3xl">{config.formTitle}</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5">
            {config.fields.map((f) => {
              const err = errors[f.name];
              const common = {
                id: `f-${f.name}`,
                name: f.name,
                value: values[f.name],
                "aria-invalid": err ? true : undefined,
                "aria-describedby": err ? `e-${f.name}` : undefined,
                onBlur: () => blurField(f.name),
                className: cn(
                  "w-full border bg-paper px-4 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-forest focus:bg-white",
                  err ? "border-sale" : "border-line",
                ),
              };
              return (
                <div key={f.name} className={cn(f.half ? "col-span-2 sm:col-span-1" : "col-span-2")}>
                  <label htmlFor={common.id} className="mb-1.5 block text-sm font-medium text-ink">
                    {f.label} {f.optional && <span className="font-normal text-muted">(opsional)</span>}
                  </label>
                  {f.type === "select" ? (
                    <select {...common} onChange={(e) => setField(f.name, e.target.value)} className={cn(common.className, "min-h-12")}>
                      <option value="">{f.placeholder}</option>
                      {config.provinces.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  ) : f.type === "textarea" ? (
                    <textarea {...common} rows={3} placeholder={f.placeholder} autoComplete={f.autoComplete} onChange={(e) => setField(f.name, e.target.value)} className={cn(common.className, "py-3")} />
                  ) : (
                    <input
                      {...common}
                      type={f.type ?? "text"}
                      inputMode={f.inputMode}
                      placeholder={f.placeholder}
                      autoComplete={f.autoComplete}
                      onChange={(e) => setField(f.name, e.target.value)}
                      className={cn(common.className, "min-h-12")}
                    />
                  )}
                  {err && (
                    <p id={`e-${f.name}`} className="mt-1.5 text-xs text-sale">
                      {err}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="bg-white p-5 md:p-8">
          <legend className="sr-only">{config.paymentTitle}</legend>
          <h2 className="display text-2xl text-forest-deep md:text-3xl">{config.paymentTitle}</h2>
          <div className="mt-6 space-y-3" role="radiogroup">
            {config.methods.map((m) => {
              const Icon = methodIcons[m.id];
              const on = method === m.id;
              return (
                <label
                  key={m.id}
                  className={cn("block cursor-pointer border p-4 transition-colors", on ? "border-forest bg-mint-soft" : "border-line hover:border-forest/50")}
                >
                  <span className="flex items-center gap-4">
                    <input type="radio" name="method" value={m.id} checked={on} onChange={() => setMethod(m.id)} className="size-4 accent-forest" />
                    {/* TODO: logo resmi QRIS & bank */}
                    <span className="flex h-10 w-16 items-center justify-center border border-line bg-white text-forest">
                      {m.id === "qris" ? <span className="text-sm font-black tracking-tight">QRIS</span> : <Icon className="size-5" />}
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">{m.name}</span>
                      <span className="block text-xs text-muted">{m.caption}</span>
                    </span>
                  </span>
                  {on && (
                    <ol className="mt-4 space-y-1.5 border-t border-forest/15 pl-8 pt-4 text-[13px] text-ink/80">
                      {m.steps.map((s, i) => (
                        <li key={s}>
                          {i + 1}. {s}
                        </li>
                      ))}
                    </ol>
                  )}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="bg-white p-5 md:p-8">
          <div className="mb-4 flex items-center justify-between text-sm">
            <span className="text-muted">{L.total}</span>
            <span className="display text-2xl text-forest-deep">{formatRupiah(breakdown.total)}</span>
          </div>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-forest px-8 font-semibold uppercase tracking-wide text-white transition-colors hover:bg-forest-deep disabled:opacity-60"
          >
            {busy ? <Loader2 className="size-4 animate-spin" /> : <Lock className="size-4" />} {config.submitLabel}
          </button>
          <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted">
            {config.trustNotes.map((t, i) => {
              const Icon = [ShieldCheck, Truck, Lock][i] ?? ShieldCheck;
              return (
                <li key={t} className="flex items-center gap-1.5">
                  <Icon aria-hidden className="size-3.5 text-sage" /> {t}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </form>
  );
}

function Row({ label, value, strong }: { label: string; value: React.ReactNode; strong?: boolean }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className={cn("text-muted", strong && "font-semibold text-ink")}>{label}</dt>
      <dd className={cn("tabular-nums", strong && "font-semibold text-ink")}>{value}</dd>
    </div>
  );
}
