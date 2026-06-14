# AutoDoctor

Nowoczesna strona-wizytowka warsztatu samochodowego, projektowana dla marki technicznej premium. Projekt stawia na zaufanie, konkretna komunikacje, szybki kontakt telefoniczny i wyrazna specjalizacje w obsludze samochodow marki Mercedes.

## Live

Projekt jest dostępny pod adresem: https://autodoctor.armast.pl

## Podglad

### Dark mode

Wysoki kontrast, techniczny charakter i spokojna, precyzyjna prezentacja uslug. Ciemny wariant podkresla premium ton marki, dobrze eksponuje fotografie auta i nadaje stronie bardziej warsztatowy, specjalistyczny charakter. Uklad zostal zaprojektowany tak, zeby najwazniejsze informacje, CTA i dane kontaktowe pozostawaly czytelne nawet przy mocnym, ciemnym tle.

| Homepage                                                            | About                                                             |
| ------------------------------------------------------------------- | ----------------------------------------------------------------- |
| ![AutoDoctor homepage in dark mode](docs/images/dark-homepage.jpeg) | ![AutoDoctor about page in dark mode](docs/images/dark-about.png) |

| Services                                                                | Contact                                                               |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------- |
| ![AutoDoctor services page in dark mode](docs/images/dark-services.png) | ![AutoDoctor contact page in dark mode](docs/images/dark-contact.png) |

### Light mode

Light theme pozostaje dostepny jako jasny wariant interfejsu, zachowujac te sama strukture informacji i czytelnosc podstron.

| Homepage                                                              | About                                                               |
| --------------------------------------------------------------------- | ------------------------------------------------------------------- |
| ![AutoDoctor homepage in light mode](docs/images/light-homepage.jpeg) | ![AutoDoctor about page in light mode](docs/images/light-about.png) |

| Services                                                                  | Contact                                                                 |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| ![AutoDoctor services page in light mode](docs/images/light-services.png) | ![AutoDoctor contact page in light mode](docs/images/light-contact.png) |

### Strony systemowe

Projekt zawiera customowe widoki bledow, spójne z reszta identyfikacji wizualnej. Dedykowana strona `404` pomaga uzytkownikowi wrocic do glownej sciezki, a custom error page zachowuje profesjonalny ton komunikacji takze wtedy, gdy aplikacja napotka problem.

#### Custom 404

![AutoDoctor custom 404 page](docs/images/custom-404-page.jpeg)

#### Custom error

![AutoDoctor custom error page](docs/images/custom-error-page.jpeg)

## Zakres aplikacji

- osobne podstrony: `/`, `/about`, `/services`, `/contact`
- polski interfejs i angielskie sciezki URL
- glowna konwersja przez CTA `Zadzwon teraz` i linki `tel:`
- brak formularza kontaktowego w pierwszej wersji
- tresci warsztatu z naciskiem na diagnostyke, mechanike i specjalizacje Mercedes
- tryb ciemny i jasny przez `next-themes`
- customowe strony `404` i `error`

## Uruchomienie

Zainstaluj zaleznosci:

```bash
npm install
```

Uruchom serwer developerski:

```bash
npm run dev
```

Domyslnie strona blokuje indeksowanie przez wyszukiwarki. Konfiguracja znajduje sie w `.env`. Po uruchomieniu docelowej produkcji ustaw w Vercel zmienna srodowiskowa:

```bash
ALLOW_INDEXING=true
```

Do czasu publikacji nie ustawiaj tej zmiennej albo pozostaw jej wartosc `false`.

Sprawdz build produkcyjny:

```bash
npm run build
```

Przed oddaniem zmian warto uruchomic:

```bash
npm run typecheck
npm run lint
npm run build
```

## Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- shadcn/ui
- next-themes
