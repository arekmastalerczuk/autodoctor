import Image from "next/image"
import Link from "next/link"
import { CalendarCheck, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { siteData } from "@/lib/site-data"

export function HeroSection() {
  return (
    <section className="overflow-hidden border-b border-border">
      <div className="relative bg-secondary">
        <Image
          src="/autodoctor-hero-light.png"
          alt="Samochód w technicznej oprawie serwisu AutoDoctor"
          width={2115}
          height={743}
          priority
          sizes="100vw"
          className="h-auto w-full dark:hidden"
        />
        <Image
          src="/autodoctor-hero-dark.png"
          alt="Samochód w technicznej oprawie serwisu AutoDoctor"
          width={2120}
          height={742}
          priority
          sizes="100vw"
          className="hidden h-auto w-full dark:block"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 pt-9 pb-12 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:px-8 lg:pt-12 lg:pb-16">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex rounded-full border border-lime-700/25 bg-lime-600/10 px-4 py-2 text-xs font-semibold tracking-[0.22em] text-lime-800 uppercase dark:border-lime-300/25 dark:bg-lime-300/10 dark:text-lime-100">
            Profesjonalny serwis samochodowy
          </p>
          <h1 className="max-w-4xl text-4xl leading-[0.95] font-semibold text-balance sm:text-5xl lg:text-6xl">
            Precyzyjna diagnostyka i naprawa bez zgadywania.
          </h1>
        </div>

        <div className="max-w-xl lg:justify-self-end">
          <p className="text-lg leading-8 text-muted-foreground">
            Profesjonalny serwis samochodowy, ze szczególnym naciskiem na
            pojazdy marki Mercedes. Dokładnie diagnozujemy, wybieramy
            odpowiednie rozwiązanie i&nbsp;naprawiamy, byś czuł się bezpiecznie
            na drodze.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:justify-end">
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
              <Link href="/services">Zobacz usługi</Link>
            </Button>
          </div>

          <div className="mt-7 border-l-2 border-lime-600/70 py-3 pr-4 pl-5 dark:border-lime-300/70">
            <div className="flex items-start gap-3">
              <CalendarCheck className="mt-1 size-5 shrink-0 text-lime-700 dark:text-lime-200" />
              <div>
                <p className="text-sm font-semibold">
                  Umów wizytę telefonicznie
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Najszybsza ścieżka kontaktu:{" "}
                  <Link
                    href={siteData.phoneHref}
                    className="text-lime-800 dark:text-lime-100"
                  >
                    {siteData.phone}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
