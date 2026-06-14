import { ClipboardCheck, Clock3, ScanSearch, ShieldCheck } from "lucide-react"

import { IconCard } from "@/components/about/icon-card"

const values = [
  {
    icon: ScanSearch,
    title: "Dokładność",
    text: "Zaczynamy od rozpoznania objawów i potwierdzenia przyczyny usterki. Dzięki temu naprawa ma wynikać z diagnozy, a nie z wymiany elementów na próbę.",
  },
  {
    icon: ClipboardCheck,
    title: "Transparentność",
    text: "Klient otrzymuje jasną informację, co wymaga naprawy, co można zaplanować później i jakie rozwiązanie będzie rozsądne dla konkretnego auta.",
  },
  {
    icon: Clock3,
    title: "Rzetelność",
    text: "Naprawy prowadzimy etapami: od diagnostyki, przez dobór części, po sprawdzenie efektu pracy. Jeśli zakres wymaga korekty, opieramy decyzje na realnym stanie pojazdu, a nie na pośpiechu.",
  },
  {
    icon: ShieldCheck,
    title: "Bezpieczeństwo",
    text: "Układy hamulcowe, zawieszenie, elektronika i obsługa serwisowa są wykonywane z myślą o pewnym prowadzeniu samochodu po wykonanej usłudze.",
  },
]

export function ValuesSection() {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.2em] text-lime-800 uppercase dark:text-lime-100">
            Wartości
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl">
            Cztery zasady, które porządkują codzienną pracę warsztatu.
          </h2>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <IconCard key={value.title} {...value} />
          ))}
        </div>
      </div>
    </section>
  )
}
