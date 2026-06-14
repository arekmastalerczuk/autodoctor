import type { Metadata } from "next"
import Image from "next/image"

import { ServicesCtaSection } from "@/components/services/services-cta-section"
import { ServicesGridSection } from "@/components/services/services-grid-section"
import { ServicesHeroSection } from "@/components/services/services-hero-section"
import { siteData } from "@/lib/site-data"

export const metadata: Metadata = {
  title: `Zakres usług - diagnostyka i mechanika samochodowa | ${siteData.defaultName}`,
  description: `Sprawdź zakres usług ${siteData.name} w ${siteData.address.cityLocative}: diagnostyka komputerowa, mechanika, hamulce, zawieszenie, klimatyzacja, elektronika, regeneracja wtryskiwaczy i specjalizacja Mercedes.`,
}

export default function ServicesPage() {
  return (
    <>
      <ServicesHeroSection />
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
          <div className="overflow-hidden rounded-md border border-border bg-secondary shadow-sm">
            <Image
              src="/services.png"
              alt="Diagnostyka i serwis samochodowy w nowoczesnym warsztacie"
              width={1787}
              height={880}
              sizes="(min-width: 1024px) 1280px, 100vw"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>
      <ServicesGridSection />
      <ServicesCtaSection />
    </>
  )
}
