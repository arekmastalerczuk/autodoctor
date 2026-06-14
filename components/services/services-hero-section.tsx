import Link from "next/link"
import { CarFront, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { siteData } from "@/lib/site-data"

export function ServicesHeroSection() {
  return (
    <section className="border-b border-border bg-secondary">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1fr_0.78fr] lg:items-end lg:px-8 lg:py-20">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-lime-700/25 bg-lime-600/10 px-4 py-2 text-xs font-semibold tracking-[0.22em] text-lime-800 uppercase dark:border-lime-300/25 dark:bg-lime-300/10 dark:text-lime-100">
            Zakres usług
          </p>
          <h1 className="max-w-4xl text-4xl leading-tight font-semibold text-balance sm:text-5xl lg:text-6xl">
            Zaczynamy od przyczyny, kończymy na skutecznej naprawie.
          </h1>
        </div>

        <div className="max-w-xl lg:justify-self-end">
          <p className="text-lg leading-8 text-muted-foreground">
            W <span className="font-bold">{siteData.shortName}</span> łączymy
            diagnostykę komputerową, kontrolę mechaniczną i doświadczenie w
            naprawach samochodów, ze szczególnym naciskiem na pojazdy marki
            Mercedes. Sprawdzamy objawy, potwierdzamy usterkę a&nbsp;następnie
            dobieramy zakres naprawy do realnego stanu samochodu.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-full px-6">
              <Link href={siteData.phoneHref}>
                <Phone className="size-4" />
                Zadzwoń teraz
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-border bg-muted/60 px-6 text-foreground hover:bg-accent hover:text-accent-foreground"
            >
              <Link href="/contact">
                <CarFront className="size-4" />
                Zobacz kontakt
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
