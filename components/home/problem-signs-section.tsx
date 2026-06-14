import Link from "next/link"
import {
  AlertTriangle,
  ArrowRight,
  CarFront,
  CircleGauge,
  Gauge,
  ShieldAlert,
  Snowflake,
  type LucideIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"

type ProblemSign = {
  icon: LucideIcon
  label: string
}

const problemSigns: ProblemSign[] = [
  {
    icon: AlertTriangle,
    label: "świecąca kontrolka lub powracający błąd",
  },
  {
    icon: Gauge,
    label: "spadek mocy, szarpanie albo nierówna praca",
  },
  {
    icon: CarFront,
    label: "stuki, luzy lub niepewne prowadzenie auta",
  },
  {
    icon: ShieldAlert,
    label: "piszczenie, bicie lub słabsze hamowanie",
  },
  {
    icon: Snowflake,
    label: "słabe chłodzenie albo zapach z klimatyzacji",
  },
  {
    icon: CircleGauge,
    label: "podwyższone spalanie lub trudniejszy rozruch",
  },
]

export function ProblemSignsSection() {
  const cardClassName =
    "flex min-h-24 items-start gap-4 rounded-md border border-border bg-card p-5 text-card-foreground transition-colors duration-300 hover:border-lime-600/40 hover:bg-primary/25 dark:hover:bg-lime-950/50"

  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[0.72fr_1fr] lg:items-start lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <p className="text-sm font-semibold tracking-[0.2em] text-lime-800 uppercase dark:text-lime-100">
            Objawy i usterki
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl">
            Nie musisz znać nazwy usterki. Wystarczy, że opiszesz objawy.
          </h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            Podczas rozmowy ustalimy, od czego warto zacząć diagnostykę i czy
            dany problem mieści się w zakresie naszej pracy.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-border bg-background/70 px-6 text-foreground hover:bg-accent hover:text-accent-foreground"
            >
              <Link href="/services">
                Pełny zakres usług
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {problemSigns.map((problem) => (
            <article
              key={problem.label}
              className={cardClassName}
            >
              <problem.icon className="mt-0.5 size-5 shrink-0 text-lime-700 dark:text-lime-200" />
              <p className="text-sm leading-6 font-medium">{problem.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
