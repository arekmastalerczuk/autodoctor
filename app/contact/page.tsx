import type { Metadata } from "next"

import { ContactDetailsSection } from "@/components/contact/contact-details-section"
import { ContactHeroSection } from "@/components/contact/contact-hero-section"
import { ContactMapSection } from "@/components/contact/contact-map-section"
import { siteData } from "@/lib/site-data"

export const metadata: Metadata = {
  title: `Kontakt | ${siteData.defaultName}`,
  description: `Skontaktuj się z ${siteData.defaultName} w ${siteData.address.cityLocative}. Zadzwoń pod ${siteData.phone}, sprawdź adres warsztatu i umów diagnostykę lub naprawę samochodu.`,
}

export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactDetailsSection />
      <ContactMapSection />
    </>
  )
}
