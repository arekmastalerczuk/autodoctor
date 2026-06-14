import type { Metadata } from "next"
import Link from "next/link"
import { Home } from "lucide-react"

import { Button } from "@/components/ui/button"
import { siteData } from "@/lib/site-data"

export const metadata: Metadata = {
  title: `Nie znaleziono strony | ${siteData.defaultName}`,
}

export default function NotFound() {
  return (
    <>
      <style>{`
        body:has([data-not-found-page]) footer {
          display: none;
        }
      `}</style>
      <section
        data-not-found-page
        className="relative flex flex-1 items-center overflow-hidden border-b border-border bg-background"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{ backgroundImage: "url('/404.png')" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-background/35" aria-hidden="true" />

        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-5 py-20 text-center lg:px-8 lg:py-28">
          <p className="mb-5 inline-flex rounded-full border border-lime-700/30 bg-background/90 px-4 py-2 text-xs font-semibold tracking-[0.22em] text-lime-900 uppercase shadow-sm dark:border-lime-300/25 dark:bg-lime-300/10 dark:text-lime-100">
            404 page not found
          </p>
          <h1 className="text-4xl leading-tight font-semibold text-balance sm:text-5xl">
            Wygląda na to, że zgubiłeś się po drodze.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-foreground/85 sm:text-lg md:text-xl lg:text-2xl dark:text-muted-foreground">
            Ta strona odjechała w siną dal.
          </p>

          <div className="mt-8">
            <Button asChild size="lg" className="rounded-full px-6">
              <Link href="/">
                <Home className="size-4" />
                wróć na stronę główną
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
