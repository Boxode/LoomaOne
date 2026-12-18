"use client";

import { Download, MessageCircle } from "lucide-react";
import { useLocale } from "@/shared/layout/LocaleProvider";
import { BlueprintBackdrop, EditorialHero, PageCoordinateStrip } from "@/shared/layout/editorial";
import { LuminousButton } from "@/shared/ui";
import { getPressKitCopy, PRESS_KIT_ZIP } from "../content";
import { AboutSection } from "./AboutSection";
import { ColorSection } from "./ColorSection";
import { LogoLibrary } from "./LogoLibrary";
import { LogoUsageSection } from "./LogoUsageSection";
import { PressKitNav } from "./PressKitNav";
import { TypographySection } from "./TypographySection";
import { ContactSection, VoiceSection } from "./VoiceContactSections";

/** `/press-kit`: official brand assets, guidelines and press descriptions. */
export function PressKitPage() {
  const { locale } = useLocale();
  const copy = getPressKitCopy(locale);

  return (
    <main
      id="main-content"
      className="relative z-(--z-content) flex-1 overflow-x-clip bg-[#05060A] text-[#EDEFF5]"
    >
      <BlueprintBackdrop heightClass="h-[640px]" />
      <PageCoordinateStrip
        backLabel={copy.header.back}
        sectionCode="BRAND_01"
        telemetryTag={copy.header.telemetry}
        accentHex="#F97316"
      />
      <EditorialHero
        eyebrow={copy.header.eyebrow}
        headline={copy.header.headline}
        headlineAccent={copy.header.accent}
        accentHex="#F97316"
        lead={copy.header.lead}
        metaSpecs={copy.header.meta}
        actions={
          <>
            <LuminousButton href={PRESS_KIT_ZIP} download="looma-one-press-kit.zip">
              <Download size={15} aria-hidden="true" />
              {copy.header.downloadAll}
            </LuminousButton>
            <LuminousButton href="/contact" variant="secondary">
              <MessageCircle size={15} aria-hidden="true" />
              {copy.header.contact}
            </LuminousButton>
          </>
        }
      />

      <PressKitNav items={copy.nav} />

      <div className="mx-auto max-w-315 space-y-20 px-4 pt-6 pb-24 sm:px-8 sm:pb-32">
        <AboutSection copy={copy.about} locale={locale} />
        <LogoLibrary copy={copy.logos} locale={locale} />
        <LogoUsageSection copy={copy.usage} />
        <ColorSection copy={copy.color} locale={locale} />
        <TypographySection copy={copy.type} />
        <VoiceSection copy={copy.voice} />
        <ContactSection copy={copy.contact} />
      </div>
    </main>
  );
}
