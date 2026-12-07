import type { ReactNode } from "react";
import { getOffer, products } from "@/data/products";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { StickyBuyNow } from "@/components/shared/StickyBuyNow";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { HeroSection } from "@/components/sections/HeroSection";
import { ChallengesSection } from "@/components/sections/ChallengesSection";
import { AwarenessSection } from "@/components/sections/AwarenessSection";
import { EarlyProofSection } from "@/components/sections/EarlyProofSection";
import { CausesSection } from "@/components/sections/CausesSection";
import { BodyBreakSection } from "@/components/sections/BodyBreakSection";
import { IntroFF72Section } from "@/components/sections/IntroFF72Section";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { RealPeopleSection } from "@/components/sections/RealPeopleSection";
import { BundlesSection, type BundleView } from "@/components/sections/BundlesSection";
import { MoreFeedbackSection } from "@/components/sections/MoreFeedbackSection";
import { WhyJaxlabSection } from "@/components/sections/WhyJaxlabSection";
import { SpecialOfferSection } from "@/components/sections/SpecialOfferSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingSection } from "@/components/sections/ClosingSection";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { buildProductWhatsAppUrl, estimateWithVouchers,getCheckoutHref, getOffersBySlugs, pickTestimonials, pickVideos, resolveCta, toRecommendedOffer } from "./actions";
import { pageConfig as c } from "./page.config";
import type { Offer, SectionKey } from "./types";

function toBundleView(offer: Offer): BundleView {
  return { offer, href: getCheckoutHref(offer.slug), products: offer.productIds.map((id) => products[id]) };
}

export default function LandingPage() {
  const mainOffer = getOffer(c.specialOffer.offerSlug);
  const whatsappHref = buildWhatsAppUrl(c.whatsapp.orderMessage);

  const renderers: Record<SectionKey, () => ReactNode> = {
    hero: () => <HeroSection content={c.hero} cta={resolveCta(c.hero.cta)} />,
    challenges: () => <ChallengesSection content={c.challenges} cta={resolveCta(c.challenges.cta)} />,
    awareness: () => (
      <AwarenessSection
        content={c.awareness}
        mainOfferSlug={c.awareness.cta.offerSlug}
        offers={getOffersBySlugs([...new Set([c.awareness.cta.offerSlug, ...c.awareness.conditions.map((x) => x.offerSlug)])]).map(toRecommendedOffer)}
      />
    ),
    earlyProof: () => (
      <EarlyProofSection
        content={c.earlyProof}
        cta={resolveCta(c.earlyProof.cta)}
        testimonials={pickTestimonials(c.earlyProof.testimonialIds)}
        videos={pickVideos(c.earlyProof.videoIds)}
      />
    ),
    causes: () => <CausesSection content={c.causes} />,
    bodyBreak: () => <BodyBreakSection content={c.bodyBreak} />,
    introFF72: () => <IntroFF72Section content={c.introFF72} cta={resolveCta(c.introFF72.cta)} />,
    howItWorks: () => <HowItWorksSection content={c.howItWorks} products={products} whatsappHref={whatsappHref} />,
    products: () => (
      <ProductsSection
        content={c.products}
        products={c.products.productIds.map((id) => products[id])}
        cta={resolveCta(c.products.cta)}
        productHrefs={Object.fromEntries(c.products.productIds.map((id) => [id, buildProductWhatsAppUrl(products[id].name)]))}
      />
    ),
    realPeople: () => <RealPeopleSection content={c.realPeople} cta={resolveCta(c.realPeople.cta)} videos={pickVideos(c.realPeople.videoIds)} />,
    bundles: () => (
      <BundlesSection
        content={c.bundles}
        featured={toBundleView(getOffer(c.bundles.featuredSlug))}
        bundles={getOffersBySlugs(c.bundles.bundleSlugs).map(toBundleView)}
        testimonials={pickTestimonials(c.bundles.testimonialIds)}
      />
    ),
    moreFeedback: () => (
      <MoreFeedbackSection
        content={c.moreFeedback}
        cta={resolveCta(c.moreFeedback.cta)}
        featured={pickTestimonials([c.moreFeedback.featuredId])[0]}
        others={pickTestimonials(c.moreFeedback.otherIds)}
      />
    ),
    whyJaxlab: () => <WhyJaxlabSection content={c.whyJaxlab} />,
    specialOffer: () => (
      <SpecialOfferSection
        content={c.specialOffer}
        offer={mainOffer}
        cta={resolveCta(c.specialOffer.cta)}
        estimate={estimateWithVouchers(c.specialOffer.offerSlug)}
        review={pickTestimonials([c.specialOffer.reviewId])[0]}
        whatsappHref={whatsappHref}
      />
    ),
    faq: () => <FaqSection content={c.faq} whatsappHref={whatsappHref} />,
    closing: () => <ClosingSection content={c.closing} offer={getOffer(c.closing.offerSlug)} cta={resolveCta(c.closing.cta)} />,
  };

  const sticky = resolveCta(c.stickyCta);

  return (
    <>
      <SiteHeader announcement={c.announcement} navbar={c.navbar} cta={resolveCta(c.navbar.cta)} />
      <main>
        {c.sections.map((key) => (
          <div key={key}>{renderers[key]()}</div>
        ))}
      </main>
      <SiteFooter content={c.footer} whatsappHref={whatsappHref} />
      <FloatingWhatsApp href={whatsappHref} label={c.whatsapp.floatingLabel} />
      {mainOffer.price !== null && (
        <StickyBuyNow
          href={sticky.href}
          label={sticky.label}
          title={c.stickyCta.title}
          offerSlug={sticky.offerSlug}
          price={mainOffer.price}
          image={mainOffer.image}
        />
      )}
    </>
  );
}

