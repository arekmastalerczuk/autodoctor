import type { Metadata } from "next"

import { HeroSection } from "@/components/home/hero-section"
import { KeyFactsSection } from "@/components/home/key-facts-section"
import { ProblemSignsSection } from "@/components/home/problem-signs-section"
import { siteData } from "@/lib/site-data"

export const metadata: Metadata = {
  title: siteData.defaultName,
  description: `${siteData.name} w ${siteData.address.cityLocative} oferuje diagnostykę, serwis i naprawę samochodów, ze szczególnym doświadczeniem w marce Mercedes.`,
}

export default function Page() {
  return (
    <>
      <HeroSection />
      <KeyFactsSection />
      <ProblemSignsSection />
    </>
  )
}
