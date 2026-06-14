import Link from "next/link"
import { Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { siteData } from "@/lib/site-data"

export function ContactCtaSection() {
  return (
    <section className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-8 rounded-md border border-border bg-secondary p-6 shadow-sm sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-lime-800 uppercase dark:text-lime-100">
              Kontakt telefoniczny
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-balance">
              Chcesz umówić diagnostykę lub zapytać o naprawę?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
              Najszybciej ustalisz termin telefonicznie. Opowiedz, co dzieje się
              z autem, a&nbsp;podpowiemy następny rozsądny krok.
            </p>
          </div>
          <Button asChild size="lg" className="rounded-full px-6">
            <Link href={siteData.phoneHref}>
              <Phone className="size-4" />
              {siteData.phone}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
