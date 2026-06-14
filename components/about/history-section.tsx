import { BrandLogo } from "@/components/site/brand-logo"
import { siteData } from "@/lib/site-data"

export function HistorySection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[0.85fr_1fr] lg:px-8 lg:py-20">
      <div>
        <p className="text-sm font-semibold tracking-[0.2em] text-lime-800 uppercase dark:text-lime-100">
          Historia i renoma
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl">
          Miejsce dla kierowców, którzy oczekują konkretnej odpowiedzi.
        </h2>
        <div className="mt-8 max-w-md">
          <BrandLogo sizes="(max-width: 640px) 100vw, 448px" />
        </div>
      </div>

      <div className="space-y-6 text-base leading-8 text-muted-foreground">
        <p>
          {siteData.defaultName} działa jako niezależny warsztat od{" "}
          <span className="font-bold">
            {siteData.history.establishedYear} roku.
          </span>
        </p>
        <p>
          Stale rozwijamy swoje umiejętności, biorąc udział w szkoleniach i
          kursach, aby być na bieżąco z nowinkami w technice samochodowej.
        </p>
        <p>
          Od początku zależy nam na tym, żeby klient wiedział, co dzieje się z
          jego samochodem. Najpierw sprawdzamy objawy, później dobieramy zakres
          prac, a na końcu przekazujemy czytelną informację o wykonanych
          czynnościach. Właśnie tak, dzień po dniu, budujemy renomę potwierdzaną
          przez wiele pozytywnych opinii klientów w Google.
        </p>
        <p>
          Mercedesy to marka, którą znamy wyjątkowo dobrze. Dobra znajomość
          typowych objawów i procedur tej marki pomaga szybciej zawężać
          przyczyny problemów, ale warsztat pozostaje otwarty również na
          kompleksową mechanikę innych samochodów osobowych.
        </p>
      </div>
    </section>
  )
}
