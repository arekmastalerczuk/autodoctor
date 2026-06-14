import Link from "next/link"
import { Clock, MapPin, Phone, Wrench, type LucideIcon } from "lucide-react"

import { siteData } from "@/lib/site-data"

type KeyFact = {
  icon: LucideIcon
  label: string
  value: string
  href?: string
}

const keyFacts: KeyFact[] = [
  {
    icon: Phone,
    label: "Telefon",
    value: siteData.phone,
    href: siteData.phoneHref,
  },
  {
    icon: MapPin,
    label: "Lokalizacja",
    value: `${siteData.address.street}, ${siteData.address.city}`,
    href: siteData.mapsUrl,
  },
  {
    icon: Clock,
    label: "Godziny",
    value: siteData.hours,
  },
  {
    icon: Wrench,
    label: "Specjalizacja",
    value: "Mechanika samochodowa i marka Mercedes",
  },
]

function KeyFactCard({ fact }: { fact: KeyFact }) {
  const cardClassName =
    "rounded-2xl border border-border bg-card/70 p-5 transition-colors duration-300 hover:border-lime-600/40 hover:bg-primary/25 dark:hover:bg-lime-950/50"

  const content = (
    <>
      <fact.icon className="mb-4 size-5 text-lime-700 dark:text-lime-200" />
      <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
        {fact.label}
      </p>
      <p className="mt-2 text-sm font-medium text-card-foreground">
        {fact.value}
      </p>
    </>
  )

  if (fact.href) {
    const isExternalLink = fact.href.startsWith("http")

    return (
      <Link
        href={fact.href}
        target={isExternalLink ? "_blank" : undefined}
        rel={isExternalLink ? "noopener noreferrer" : undefined}
        className={cardClassName}
      >
        {content}
      </Link>
    )
  }

  return <div className={cardClassName}>{content}</div>
}

export function KeyFactsSection() {
  return (
    <section className="mx-auto my-8 grid max-w-7xl gap-6 px-5 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
      {keyFacts.map((fact) => (
        <KeyFactCard key={fact.label} fact={fact} />
      ))}
    </section>
  )
}
