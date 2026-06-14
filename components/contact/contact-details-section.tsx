import Link from "next/link"
import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react"

import { siteData } from "@/lib/site-data"

type ContactItem = {
  icon: LucideIcon
  label: string
  value: string
  href?: string
  isExternal?: boolean
}

const contactItems: ContactItem[] = [
  {
    icon: Phone,
    label: "Telefon",
    value: siteData.phone,
    href: siteData.phoneHref,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteData.email,
    href: siteData.emailHref,
  },
  {
    icon: MapPin,
    label: "Adres",
    value: siteData.address.full,
    href: siteData.mapsUrl,
    isExternal: true,
  },
  {
    icon: Clock,
    label: "Godziny pracy",
    value: siteData.hours,
  },
]

function ContactCard({ item }: { item: ContactItem }) {
  const cardClassName =
    "rounded-md border border-border bg-card p-6 text-card-foreground transition-colors duration-300 hover:border-lime-600/40 hover:bg-primary/25 dark:hover:bg-lime-950/50"

  const content = (
    <>
      <item.icon className="mb-5 size-6 text-lime-700 dark:text-lime-200" />
      <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
        {item.label}
      </p>
      <p className="mt-3 text-base font-semibold text-card-foreground">
        {item.value}
      </p>
    </>
  )

  if (item.href) {
    return (
      <Link
        href={item.href}
        target={item.isExternal ? "_blank" : undefined}
        rel={item.isExternal ? "noopener noreferrer" : undefined}
        className={cardClassName}
      >
        {content}
      </Link>
    )
  }

  return <div className={cardClassName}>{content}</div>
}

export function ContactDetailsSection() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.2em] text-lime-800 uppercase dark:text-lime-100">
            Dane kontaktowe
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl">
            Wybierz najwygodniejszą drogę kontaktu.
          </h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            Przy umawianiu wizyty warto krótko opisać objawy, markę i model
            samochodu oraz sytuacje, w&nbsp;których problem się pojawia.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactItems.map((item) => (
            <ContactCard key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
