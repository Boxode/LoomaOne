"use client";

import { useLocale } from "@/shared/layout/LocaleProvider";
import { DesktopOfflineSection } from "@/features/desktop-distribution";
import { PricingSection } from "@/features/pricing";
import { FaqFinalCtaSection } from "@/features/trust-and-support";
import { CollaborationSection } from "./collaboration/CollaborationSection";
import { CompatibilitySection } from "./compatibility/CompatibilitySection";
import { Hero } from "./hero/Hero";
import { JourneySection } from "./journey/JourneySection";
import { SharedContextSection } from "./shared-context/SharedContextSection";

export function HomePageClient() {
  const { content } = useLocale();

  return (
    <main id="main-content" className="relative z-[var(--z-content)] flex-1">
      <Hero hero={content.hero} />
      <JourneySection journey={content.journey} />
      <SharedContextSection content={content.sharedContext} />
      <CollaborationSection content={content.collaboration} />
      <DesktopOfflineSection content={content.desktop} />
      <CompatibilitySection content={content.compatibility} />
      <PricingSection content={content.pricing} />
      <FaqFinalCtaSection content={content.faqFinalCta} />
    </main>
  );
}
