import { BadgeCheck, CarFront, Sparkles, Wrench } from "lucide-react"
import { IconCard } from "@/components/about/icon-card"

const specializations = [
  {
    icon: CarFront,
    title: "Doświadczenie z marką",
    text: "Mercedesy często wymagają połączenia diagnostyki elektroniki, mechanicznej kontroli i znajomości typowych rozwiązań konstrukcyjnych.",
  },
  {
    icon: Wrench,
    title: "Naprawa zamiast zgadywania",
    text: "Przed wymianą części szukamy potwierdzenia usterki. To ogranicza niepotrzebne koszty i skraca drogę do skutecznego rozwiązania.",
  },
  {
    icon: BadgeCheck,
    title: "Standard obsługi",
    text: "Łączymy doświadczenie, sprawdzone procedury i uczciwą komunikację, oferując obsługę na poziomie oczekiwanym przez wymagających kierowców",
  },
  {
    icon: Sparkles,
    title: "Kompleksowy serwis",
    text: "Obsługujemy także inne samochody osobowe, wykonując diagnostykę, naprawy mechaniczne, hamulce, zawieszenie, klimatyzację, elektronikę i serwis eksploatacyjny.",
  },
]

export function SpecializationSection() {
  return (
    <section className="border-y border-border bg-muted/55">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-3 lg:px-8 lg:py-20">
        <div className="md:col-span-1">
          <p className="text-sm font-semibold tracking-[0.2em] text-lime-800 uppercase dark:text-lime-100">
            Specjalizacja
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-balance">
            Mercedes wymaga dokładności i dobrego zaplecza technicznego.
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 md:col-span-2">
          {specializations.map((item) => (
            <IconCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
