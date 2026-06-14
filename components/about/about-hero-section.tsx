import Link from "next/link"
import { Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { siteData } from "@/lib/site-data"

export function AboutHeroSection() {
  return (
    <section className="border-b border-border bg-secondary">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1fr_0.78fr] lg:items-end lg:px-8 lg:py-20">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-lime-700/25 bg-lime-600/10 px-4 py-2 text-xs font-semibold tracking-[0.22em] text-lime-800 uppercase dark:border-lime-300/25 dark:bg-lime-300/10 dark:text-lime-100">
            O warsztacie
          </p>
          <h1 className="max-w-4xl text-4xl leading-tight font-semibold text-balance sm:text-5xl lg:text-6xl">
            Warsztat, w którym diagnoza jest początkiem dobrej naprawy.
          </h1>
        </div>

        <div className="max-w-xl lg:justify-self-end">
          <p className="text-lg leading-8 text-muted-foreground">
            {siteData.defaultName} to niezależny serwis samochodowy z
            technicznym podejściem do pracy i&nbsp;szczególnym doświadczeniem
            przy samochodach marki Mercedes. Stawiamy na precyzję, spokojną
            komunikację i&nbsp;naprawy, które mają rozwiązywać przyczynę
            problemu.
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
              <Link href="/services">Sprawdź zakres usług</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
