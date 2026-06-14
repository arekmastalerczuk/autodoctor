import Image from "next/image"
import Link from "next/link"
import { MapPinned } from "lucide-react"

import { Button } from "@/components/ui/button"
import { siteData } from "@/lib/site-data"

export function ContactMapSection() {
  return (
    <section className="border-t border-border bg-muted/55">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[0.72fr_1fr] lg:items-stretch lg:px-8 lg:py-20">
        <div className="rounded-md border border-border bg-card p-6 text-card-foreground shadow-sm sm:p-8">
          <MapPinned className="mb-5 size-7 text-lime-700 dark:text-lime-200" />
          <p className="text-sm font-semibold tracking-[0.2em] text-lime-800 uppercase dark:text-lime-100">
            Dojazd
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-balance">
            Warsztat w {siteData.address.cityLocative},{" "}
            {siteData.address.street}.
          </h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            {siteData.address.full}. Otwórz pełną mapę, żeby wyznaczyć trasę z
            aktualnej lokalizacji.
          </p>
          <Button asChild size="lg" className="mt-7 rounded-full px-6">
            <Link
              href={siteData.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPinned className="size-4" />
              Nawiguj w Google Maps
            </Link>
          </Button>
        </div>

        <Link
          href={siteData.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Otwórz mapę dojazdu do ${siteData.defaultName} w Google Maps`}
          className="group relative min-h-[360px] overflow-hidden rounded-md border border-border bg-card shadow-sm transition outline-none hover:border-lime-600/45 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Image
            src="/autodoctor-map.png"
            alt={`Mapa dojazdu do ${siteData.defaultName}`}
            width={1200}
            height={675}
            className="h-full min-h-[360px] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          />
          <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-background/95 px-4 py-2 text-sm font-semibold text-foreground shadow-sm ring-1 ring-border backdrop-blur-sm transition group-hover:bg-lime-100 dark:group-hover:bg-lime-950">
            <MapPinned className="size-4 text-lime-700 dark:text-lime-200" />
            Otwórz w Google Maps
          </span>
        </Link>
      </div>
    </section>
  )
}
