import Image from "next/image";
import { CtaButton } from "@/components/shared/CtaButton";
import { OliveBranch, Title, card, container } from "@/components/shared/ui";
import type { CtaLink, Product, ProductsContent } from "@/modules/landing/types";
import { cn } from "@/lib/utils";

/** SECTION 08 brief: lima produk, gaya kartu referensi (foto di panel krem + info) */
export function ProductsSection({
  content,
  products,
  cta,
  productHrefs,
}: {
  content: ProductsContent;
  products: Product[];
  cta: CtaLink;
  /** Link order per produk (WhatsApp), key = product id */
  productHrefs: Record<string, string>;
}) {
  return (
    <section id="produk" className="relative overflow-hidden bg-paper py-12 md:py-20">
      <OliveBranch className="-left-6 top-10 w-20 md:w-32" flip />
      <div className={container}>
        <Title title={content.title} />
        <p className="mx-auto mt-3 max-w-md text-center text-[13px] text-muted md:text-base">{content.lead}</p>

        <div className="mt-8 space-y-4 md:mt-12 md:space-y-6">
          {products.map((p, i) => (
            <article key={p.id} className={cn(card, "grid overflow-hidden md:grid-cols-[0.9fr_1.1fr]", i % 2 === 1 && "md:grid-cols-[1.1fr_0.9fr]")}>
              <div className={cn("relative flex items-end justify-center gap-4 bg-gradient-to-b from-[#eef5ea] to-[#e3ecdc] px-4 pb-6 pt-8", i % 2 === 1 && "md:order-2")}>
                <div className="relative h-52 w-28 md:h-72 md:w-36">
                  <Image src={p.image} alt={p.name} fill sizes="160px" className="object-contain object-bottom drop-shadow-[0_10px_12px_rgba(0,0,0,0.2)]" />
                </div>
                {p.ingredientImage && (
                  <div className="relative h-36 w-28 overflow-hidden rounded-xl md:h-48 md:w-36">
                    <Image src={p.ingredientImage} alt={p.ingredientCaption} fill sizes="160px" className="object-cover" />
                  </div>
                )}
                <span className="absolute left-4 top-3 font-serif text-4xl font-bold italic text-[#3f7d4f]/25">0{i + 1}</span>
              </div>

              <div className="p-5 md:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3f7d4f]">{p.label}</p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-forest-deep md:text-3xl">{p.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink md:text-base">{p.highlight}</p>
                <p className="mt-1 text-[13px] text-muted">{p.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.keyIngredients.map((k) => (
                    <span key={k} className="rounded-full bg-mint-soft px-2.5 py-1 text-[11px] font-medium text-forest">
                      {k}
                    </span>
                  ))}
                </div>
                <ul className="mt-3 space-y-0.5 text-[12px] text-muted">
                  {p.packFacts.map((f) => (
                    <li key={f}>✓ {f}</li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  {/* TODO: cara pakai sesuai panduan resmi; testimoni per produk */}
                  <p className="text-[12px] text-muted">
                    {content.usagePrefix}: <strong className="font-serif text-lg text-forest-deep">{p.dose}</strong>
                  </p>
                  <CtaButton label={cta.label} href={productHrefs[p.id] ?? cta.href} location={`product_${p.id}`} size="sm" className="px-5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
