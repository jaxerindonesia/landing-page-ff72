"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Building2, Lock, MapPin, ShoppingCart, User } from "lucide-react";
import { WhatsAppGlyph } from "@/components/shared/FloatingWhatsApp";
import { card } from "@/components/shared/ui";
import type { SpecialOfferContent } from "@/modules/landing/types";
import { buildPrefilledCheckoutHref, validateQuickCheckout } from "@/modules/landing/quick-checkout";
import { trackCtaClick } from "@/lib/tracking";
import { cn } from "@/lib/utils";

/**
 * Checkout ringkas di landing (referensi 5). Data dibawa ke /checkout
 * agar user tinggal melengkapi provinsi/kota/kecamatan/kode pos & klaim voucher.
 */
export function QuickCheckout({ content, offerSlug }: { content: SpecialOfferContent["checkout"]; offerSlug: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [wa, setWa] = useState("");
  const [address, setAddress] = useState("");
  const [method, setMethod] = useState<"qris" | "bank_transfer">("qris");
  const [errors, setErrors] = useState<{ name?: string; wa?: string }>({});

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateQuickCheckout({ name, wa });
    setErrors(errs);
    if (errs.name || errs.wa) return;
    trackCtaClick("quick_checkout", offerSlug);
    router.push(buildPrefilledCheckoutHref(offerSlug, { name, wa, address, method }));
  }

  const input =
    "w-full rounded-lg border bg-white py-2.5 pl-9 pr-3 text-[13px] text-ink outline-none placeholder:text-muted/60 focus:border-forest";

  return (
    <form onSubmit={submit} noValidate className={cn(card, "p-4 md:p-6")}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 font-serif text-lg font-bold italic text-forest-deep md:text-2xl">
          <ShoppingCart aria-hidden className="size-5 not-italic" /> {content.title}
        </h3>
        <span className="flex items-center gap-1 text-[10px] font-semibold text-forest md:text-xs">
          <Lock aria-hidden className="size-3" /> {content.secureLabel}
        </span>
      </div>

      <div className="mt-4 space-y-3">
        <Field id="qc-name" label={content.fields.name} error={errors.name}>
          <User aria-hidden className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input id="qc-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={content.placeholders.name} className={cn(input, errors.name ? "border-sale" : "border-line")} />
        </Field>
        <Field id="qc-wa" label={content.fields.whatsapp} error={errors.wa}>
          <WhatsAppGlyph className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input id="qc-wa" type="tel" inputMode="tel" autoComplete="tel" value={wa} onChange={(e) => setWa(e.target.value)} placeholder={content.placeholders.whatsapp} className={cn(input, errors.wa ? "border-sale" : "border-line")} />
        </Field>
        <Field id="qc-address" label={content.fields.address} optional>
          <MapPin aria-hidden className="absolute left-3 top-3 size-4 text-muted" />
          <textarea id="qc-address" rows={2} autoComplete="street-address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder={content.placeholders.address} className={cn(input, "border-line")} />
        </Field>

        <fieldset>
          <legend className="mb-1.5 text-[12px] font-semibold text-ink">Metode Pembayaran *</legend>
          <div className="grid grid-cols-2 gap-2">
            {content.methods.map((m) => (
              <label
                key={m.id}
                className={cn(
                  "flex cursor-pointer items-center gap-2 rounded-xl border p-2.5 transition-colors",
                  method === m.id ? "border-forest bg-mint-soft" : "border-line bg-white",
                )}
              >
                <input type="radio" name="qc-method" checked={method === m.id} onChange={() => setMethod(m.id)} className="size-4 accent-forest" />
                {m.id === "qris" ? (
                  <span className="text-sm font-black tracking-tight text-ink">QRIS</span>
                ) : (
                  <Building2 aria-hidden className="size-5 text-forest" />
                )}
                <span className="min-w-0 text-[10px] leading-tight text-muted md:text-xs">
                  {m.id === "bank_transfer" && <strong className="block text-ink">{m.title}</strong>}
                  {m.body}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <button
        type="submit"
        className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#2f6d45] to-[#173f28] font-semibold text-white shadow-[0_8px_18px_-8px_rgba(18,48,31,0.7)]"
      >
        <Lock aria-hidden className="size-4" /> {content.submitLabel} <ArrowRight aria-hidden className="size-4" />
      </button>
    </form>
  );
}

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-[12px] font-semibold text-ink">
        {label} {optional ? <span className="font-normal text-muted">(opsional)</span> : <span className="text-sale">*</span>}
      </label>
      <div className="relative">{children}</div>
      {error && <p className="mt-1 text-[11px] text-sale">{error}</p>}
    </div>
  );
}
