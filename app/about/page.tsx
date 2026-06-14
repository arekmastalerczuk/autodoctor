import type { Metadata } from "next"

import { AboutEngineSection } from "@/components/about/about-engine-section"
import { AboutHeroSection } from "@/components/about/about-hero-section"
import { ContactCtaSection } from "@/components/about/contact-cta-section"
import { HistorySection } from "@/components/about/history-section"
import { SpecializationSection } from "@/components/about/specialization-section"
import { ValuesSection } from "@/components/about/values-section"
import { WorkApproachSection } from "@/components/about/work-approach-section"
import { siteData } from "@/lib/site-data"

export const metadata: Metadata = {
  title: `O nas | ${siteData.defaultName}`,
  description: `Poznaj podejście ${siteData.name} do diagnostyki, naprawy i obsługi samochodów, ze szczególnym doświadczeniem w marce Mercedes.`,
}

export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <HistorySection />
      <SpecializationSection />
      <AboutEngineSection />
      <WorkApproachSection />
      <ValuesSection />
      <ContactCtaSection />
    </>
  )
}
