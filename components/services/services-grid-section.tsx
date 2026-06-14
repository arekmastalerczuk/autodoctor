import {
  Activity,
  BadgeCheck,
  CarFront,
  CircleGauge,
  Cpu,
  ShieldCheck,
  Snowflake,
  Wrench,
  type LucideIcon,
} from "lucide-react"

type ServiceItem = {
  icon: LucideIcon
  title: string
  description: string
  problems: string[]
}

const services: ServiceItem[] = [
  {
    icon: CircleGauge,
    title: "Diagnostyka komputerowa i analiza usterek",
    description:
      "Odczytujemy błędy, analizujemy parametry pracy i zestawiamy dane z objawami widocznymi w samochodzie.",
    problems: [
      "kontrolki na desce rozdzielczej",
      "spadek mocy lub nierówna praca silnika",
      "usterki powracające po skasowaniu błędów",
    ],
  },
  {
    icon: Wrench,
    title: "Mechanika pojazdowa",
    description:
      "Wykonujemy naprawy mechaniczne po wcześniejszym rozpoznaniu przyczyny problemu i ustaleniu rozsądnego zakresu prac.",
    problems: [
      "nietypowe dźwięki podczas jazdy",
      "wycieki płynów eksploatacyjnych",
      "problemy z pracą silnika lub osprzętu",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Obsługa i naprawa układu hamulcowego",
    description:
      "Sprawdzamy elementy hamulców, skuteczność działania i stan części odpowiedzialnych za bezpieczne zatrzymanie auta.",
    problems: [
      "piszczenie lub bicie przy hamowaniu",
      "wydłużona droga hamowania",
      "miękki pedał hamulca lub nierówna praca układu",
    ],
  },
  {
    icon: CarFront,
    title: "Zawieszenie i układ kierowniczy",
    description:
      "Diagnozujemy luzy, stuki i objawy wpływające na prowadzenie samochodu oraz komfort codziennej jazdy.",
    problems: [
      "stuki na nierównościach",
      "ściąganie auta podczas jazdy",
      "drgania kierownicy lub niepewne prowadzenie",
    ],
  },
  {
    icon: Snowflake,
    title: "Obsługa klimatyzacji",
    description:
      "Zajmujemy się kontrolą działania klimatyzacji, podstawową obsługą układu i diagnozą problemów z chłodzeniem.",
    problems: [
      "słabe chłodzenie wnętrza",
      "nieprzyjemny zapach z nawiewów",
      "hałas lub przerwy w pracy klimatyzacji",
    ],
  },
  {
    icon: Activity,
    title: "Regeneracja wtryskiwaczy do samochodów osobowych",
    description:
      "Regenerujemy wtryskiwacze w autach osobowych, gdy objawy wskazują na problem z dawkowaniem paliwa.",
    problems: [
      "nierówna praca silnika",
      "dymienie lub trudniejszy rozruch",
      "podwyższone spalanie albo spadek kultury pracy",
    ],
  },
  {
    icon: Cpu,
    title: "Elektronika samochodowa",
    description:
      "Szukamy przyczyn usterek elektronicznych, które często wymagają połączenia danych diagnostycznych i kontroli instalacji.",
    problems: [
      "problemy z modułami lub czujnikami",
      "błędy komunikacji w samochodzie",
      "usterki wyposażenia elektrycznego",
    ],
  },
  {
    icon: BadgeCheck,
    title: "Serwis eksploatacyjny",
    description:
      "Wykonujemy regularną obsługę samochodu z dbałością o właściwy dobór części, płynów i kolejność prac.",
    problems: [
      "planowana wymiana oleju i filtrów",
      "kontrola stanu auta przed dalszą eksploatacją",
      "obsługa wynikająca z przebiegu lub wieku samochodu",
    ],
  },
  {
    icon: CarFront,
    title: "Specjalizacja Mercedes",
    description:
      "Przy samochodach marki Mercedes wykorzystujemy znajomość typowych rozwiązań konstrukcyjnych, elektroniki i procedur diagnostycznych.",
    problems: [
      "usterki wymagające dokładnej diagnostyki",
      "problemy z elektroniką i osprzętem",
      "naprawy, które wymagają doświadczenia z marką",
    ],
  },
]

function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article className="flex h-full flex-col rounded-md border border-border bg-card p-6 text-card-foreground transition-colors duration-300 hover:border-lime-600/40 hover:bg-primary/25 dark:hover:bg-lime-950/50">
      <service.icon className="mb-5 size-6 text-lime-700 dark:text-lime-200" />
      <h3 className="text-xl font-semibold text-balance">{service.title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        {service.description}
      </p>

      <div className="mt-6">
        <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          Typowe objawy
        </p>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
          {service.problems.map((problem) => (
            <li key={problem} className="flex gap-2">
              <span
                className="mt-2 size-1.5 shrink-0 rounded-full bg-lime-700 dark:bg-lime-200"
                aria-hidden="true"
              />
              <span>{problem}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function ServicesGridSection() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.2em] text-lime-800 uppercase dark:text-lime-100">
            Co robimy
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl">
            Konkretne obszary pracy, bez wymiany części na próbę.
          </h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            Poniższe grupy pomagają szybko sprawdzić, czy zajmujemy się danym
            problemem. Ostateczny zakres prac ustalamy po rozmowie i diagnostyce
            samochodu.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
