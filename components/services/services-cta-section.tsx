import Link from "next/link"
import { Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { siteData } from "@/lib/site-data"

export function ServicesCtaSection() {
  return (
    <section className="border-t border-border bg-muted/55">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-8 rounded-md border border-border bg-card p-6 shadow-sm sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-lime-800 uppercase dark:text-lime-100">
              Umów wizytę
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-balance">
              Opowiedz, co dzieje się z autem. Dobierzemy następny krok.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
              Telefonicznie najłatwiej ustalić objawy, termin i pierwszy zakres
              diagnostyki. To dobry punkt startu przed naprawą.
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
