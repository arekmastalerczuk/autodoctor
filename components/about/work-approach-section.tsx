const approach = [
  "Rozmowa o objawach i historii auta przed rozpoczęciem prac.",
  "Diagnostyka komputerowa uzupełniona kontrolą stanu mechanicznego.",
  "Wyjaśnienie priorytetów: co jest pilne, a co można zaplanować.",
  "Naprawa z użyciem rozwiązań dopasowanych do stanu samochodu.",
  "Końcowa weryfikacja, żeby klient odebrał auto z konkretną informacją zwrotną.",
]

export function WorkApproachSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-lime-800 uppercase dark:text-lime-100">
            Podejście do pracy
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl">
            Proces ma być zrozumiały od telefonu po odbiór auta.
          </h2>
          <p className="mt-5 text-base leading-8 text-muted-foreground">
            Najlepsza naprawa zaczyna się od dobrze postawionego pytania: jaki
            jest objaw, kiedy się pojawia, w jakich warunkach i co zostało już
            sprawdzone. Dlatego kontakt telefoniczny jest najprostszą drogą do
            ustalenia wizyty i pierwszego zakresu diagnostyki.
          </p>
        </div>

        <div className="grid gap-3">
          {approach.map((item, index) => (
            <div
              key={item}
              className="flex gap-4 rounded-md border border-border bg-card p-5 transition-colors duration-300 hover:border-lime-600/40 hover:bg-primary/25 dark:hover:bg-lime-950/50"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                {index + 1}
              </span>
              <p className="pt-1 text-sm leading-7 text-card-foreground">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
