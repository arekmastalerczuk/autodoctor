"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Home, RefreshCw, Wrench } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <>
      <style>{`
        body:has([data-error-page]) footer {
          display: none;
        }
      `}</style>
      <section
        data-error-page
        className="relative isolate flex flex-1 items-center overflow-hidden border-b border-border bg-background"
      >
        <Image
          src="/error.png"
          alt=""
          fill
          aria-hidden="true"
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover opacity-70 dark:opacity-95"
        />
        <div className="absolute inset-0 -z-10 bg-background/25 dark:bg-background/35" />

        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.72fr_1fr] lg:items-center lg:px-8 lg:py-24">
          <div className="rounded-md border border-border/50 bg-secondary/15 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:bg-secondary/30">
            <div className="inline-flex items-center gap-3 rounded-full border border-lime-700/30 bg-background/90 px-4 py-2 text-lime-900 shadow-sm dark:border-lime-300/25 dark:bg-lime-300/10 dark:text-lime-100">
              <Wrench className="size-5" />
              <p className="text-sm font-semibold tracking-[0.2em] uppercase">
                Błąd aplikacji
              </p>
            </div>
            <p className="mt-8 text-4xl leading-tight font-semibold tracking-normal text-foreground sm:text-5xl">
              Coś poszło nie tak
            </p>
          </div>

          <div className="max-w-2xl rounded-md border border-border/50 bg-background/15 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:bg-background/30">
            <p className="mb-5 inline-flex rounded-full border border-lime-700/30 bg-background/90 px-4 py-2 text-xs font-semibold tracking-[0.22em] text-lime-900 uppercase shadow-sm dark:border-lime-300/25 dark:bg-lime-300/10 dark:text-lime-100">
              Chwilowy problem
            </p>
            <h1 className="text-4xl leading-tight font-semibold text-balance sm:text-5xl">
              Nie udało się poprawnie wczytać tej części strony.
            </h1>
            <p className="mt-5 text-base leading-8 text-foreground/85 sm:text-lg dark:text-muted-foreground">
              Spróbuj ponownie za chwilę. Jeśli problem będzie się powtarzał,
              wróć na stronę główną albo skontaktuj się telefonicznie z
              warsztatem.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg" className="rounded-full px-6">
                <Link href="/">
                  <Home className="size-4" />
                  Wróć na start
                </Link>
              </Button>
              <Button
                type="button"
                size="lg"
                onClick={reset}
                variant="outline"
                className="rounded-full border-border bg-muted/60 px-6 text-foreground hover:bg-accent hover:text-accent-foreground"
              >
                <RefreshCw className="size-4" />
                Spróbuj ponownie
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
