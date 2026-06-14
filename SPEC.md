# Specyfikacja techniczna strony warsztatu samochodowego

## 1. Cel projektu

Celem projektu jest przygotowanie nowoczesnej strony-wizytówki warsztatu samochodowego prowadzonej w języku polskim. Strona ma budować zaufanie, wyróżniać warsztat wizualnie na tle typowych lokalnych stron usługowych oraz maksymalnie ułatwiać kontakt telefoniczny.

Projekt ma zostać zrealizowany w istniejącym stacku:

- Next.js 16 z App Routerem
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui
- lucide-react
- next-themes
- Bun jako package manager i runner skryptów

Interfejs użytkownika ma być po polsku, natomiast ścieżki URL mają pozostać w języku angielskim.

## 2. Założenia produktowe

### 2.1. Charakter marki

Strona ma prezentować warsztat jako miejsce technicznie kompetentne, precyzyjne i godne zaufania. Kierunek wizualny: premium techniczny.

Preferowany ton komunikacji:

- profesjonalny
- konkretny
- spokojnie pewny siebie
- nastawiony na jakość diagnozy i naprawy
- bez przesadnego marketingowego tonu

Warsztat jest kompleksowy, ale w szczególności specjalizuje się w pojazdach marki Mercedes. Nie jest to serwis autoryzowany, ale posiada bardzo dobrą renomę, wieloletnie doświadczenie i ugruntowaną pozycję na rynku. Pozycję tą potwierdzają pozytywne opinie Google oraz wielu zadowolonych klientów, którzy rekomendują go jako miejsce, w którym można liczyć na bardzo wysoką jakość usług na poziomie serwisów autoryzowanych, a jednocześnie przystępne ceny.

### 2.2. Główna konwersja

Głównym celem strony w zakresie kontaktu z klientem jest kontakt telefoniczny.

W pierwszej wersji nie wdrażamy formularza kontaktowego. Strona powinna zawierać:

- widoczne CTA `Zadzwoń teraz`
- link `tel:` w hero, nagłówku mobilnym i sekcji kontaktowej
- adres e-mail jako opcjonalny kanał kontaktu
- osadzoną mapę lub czytelny link do mapy
- godziny otwarcia
- dane adresowe

### 2.3. Dane jako placeholdery

Do czasu dostarczenia realnych danych należy używać placeholderów opisowych, a nie fikcyjnych danych udających prawdziwe.

Wymagane placeholdery:

- `[NAZWA_WARSZTATU]`, domyślnie: `AutoDoctor`
- `[ADRES_ULICA_I_NUMER]`
- `[KOD_POCZTOWY]`
- `[MIASTO]`
- `[TELEFON]`
- `[EMAIL]`
- `[GODZINY_OTWARCIA]`
- `[GOOGLE_MAPS_URL]`
- `[GOOGLE_MAPS_EMBED_URL]`
- `[LATITUDE]`
- `[LONGITUDE]`
- `[LISTA_KONKRETNYCH_USLUG]`
- `[ZDJECIA_WARSZTATU]`
- `[OPINIE_KLIENTOW]`

## 3. Architektura informacji

Strona ma składać się z osobnych podstron. Etykiety nawigacji są po polsku, a adresy URL po angielsku.

| URL         | Etykieta w nawigacji | Cel strony                                                                    |
| ----------- | -------------------- | ----------------------------------------------------------------------------- |
| `/`         | Start                | Główna prezentacja warsztatu, hero, skrót usług, wyróżniki, CTA telefoniczne  |
| `/about`    | O nas                | Historia, podejście do pracy, specjalizacja w Mercedesie, zespół lub wartości |
| `/services` | Zakres usług         | Lista usług, obszary specjalizacji, proces diagnozy i naprawy                 |
| `/contact`  | Kontakt              | Telefon, adres, godziny, mapa, szybkie informacje przed wizytą                |

### 3.1. Nawigacja

Nagłówek powinien zawierać:

- logo lub tekstowe logo `[NAZWA_WARSZTATU]`
- linki: `Start`, `O nas`, `Zakres usług`, `Kontakt`
- wyróżniony przycisk `Zadzwoń teraz`
- responsywne menu mobilne
- aktywny stan aktualnej podstrony

Nagłówek powinien być sticky lub semi-sticky, ale nie może zasłaniać treści po przejściu do sekcji ani utrudniać korzystania na mobile.

### 3.2. Stopka

Stopka powinna zawierać:

- logo lub nazwę warsztatu
- skrócone dane NAP: nazwa, adres, telefon
- linki do podstron
- godziny otwarcia
- link do mapy
- informację copyright
- opcjonalnie link do polityki prywatności, jeśli zostanie dodana mapa lub zewnętrzne skrypty analityczne

## 4. Zakres podstron

### 4.1. Strona główna `/`

Strona główna ma być najmocniejszą wizualnie częścią serwisu.

Wymagane sekcje:

1. Hero
   - mocny nagłówek po polsku
   - jasna deklaracja specjalizacji, np. kompleksowy warsztat ze szczególnym doświadczeniem w Mercedesie
   - główne CTA `Zadzwoń teraz`
   - drugorzędne CTA `Zobacz usługi` lub `Kontakt`
   - zdjęcie lub kompozycja wizualna związana z autem, diagnostyką albo warsztatem

2. Pasek kluczowych informacji
   - telefon
   - lokalizacja
   - godziny otwarcia
   - specjalizacja Mercedes

3. Skrót usług
   - diagnostyka komputerowa
   - mechanika pojazdowa
   - układ hamulcowy
   - zawieszenie
   - klimatyzacja
   - elektronika i eksploatacja
   - bez eksponowania opon i przygotowania do przeglądu

4. Wyróżniki warsztatu
   - precyzyjna diagnostyka
   - doświadczenie z Mercedesem
   - przejrzysta komunikacja
   - jakość części i procedur

5. Opinie klientów
   - placeholdery do czasu dostarczenia realnych opinii
   - nie wymyślać ocen ani cytatów jako prawdziwych

6. Końcowe CTA
   - telefon
   - krótka zachęta do umówienia wizyty

### 4.2. O nas `/about`

Strona ma budować wiarygodność.

Wymagane treści:

- krótka historia warsztatu lub placeholder do uzupełnienia
- opis podejścia do diagnozy i naprawy
- wyróżnienie specjalizacji w Mercedesie
- sekcja wartości: dokładność, transparentność, terminowość, bezpieczeństwo
- zdjęcia warsztatu, stanowisk lub detali pracy
- CTA do kontaktu telefonicznego

Nie należy deklarować liczby lat doświadczenia, certyfikatów, marek partnerskich ani autoryzacji bez realnych danych, ale można zastosować placeholdery.

### 4.3. Zakres usług `/services`

Strona ma być skanowalna i konkretna.

Wymagane grupy usług:

- diagnostyka komputerowa i analiza usterek
- mechanika pojazdowa
- obsługa i naprawa układu hamulcowego
- naprawy zawieszenia i układu kierowniczego
- obsługa klimatyzacji
- regeneracja wtryskiwaczy do samochodów osobowych
- elektronika samochodowa
- serwis eksploatacyjny
- specjalizacja Mercedes

Każda grupa usług powinna mieć:

- krótki opis
- przykładowe problemy klienta
- ikonę z lucide-react, jeśli pasuje do kontekstu
- CTA do telefonu lub kontaktu

### 4.4. Kontakt `/contact`

Strona kontaktowa ma umożliwiać szybkie wykonanie telefonu i dojazd.

Wymagane elementy:

- telefon jako duży, klikalny link `tel:`
- adres
- godziny otwarcia
- e-mail, jeśli zostanie podany
- mapa osadzona przez iframe albo statyczny blok z linkiem do Google Maps
- brak formularza kontaktowego w pierwszej wersji

Jeżeli używany jest iframe Google Maps, trzeba zadbać o:

- lazy loading
- tytuł iframe
- fallback w postaci linku do mapy
- uwzględnienie wpływu zewnętrznego osadzenia na prywatność i wydajność

## 5. Wymagania wizualne

### 5.1. Kierunek artystyczny

Strona powinna wyglądać jak premium techniczna marka usługowa, a nie generyczny szablon lokalnej firmy.

Rekomendacje:

- ciemna baza kolorystyczna z wysokim kontrastem (ale docelowo również jasna wersja strony)
- jasne sekcje jako kontrapunkt tylko tam, gdzie poprawiają czytelność
- akcent w kolorze technicznym, np. elektryczna zieleń, chłodny błękit lub stalowy cyjan
- duża, mocna typografia w hero
- modularne sekcje inspirowane bento grid
- zdjęcia prawdziwego warsztatu lub wysokiej jakości zdjęcia detali samochodowych
- subtelne mikrointerakcje

Unikać:

- stockowych, zbyt ogólnych zdjęć uśmiechniętych mechaników bez kontekstu
- układów wyglądających jak landing page SaaS bez związku z motoryzacją
- fałszywych opinii, liczb i certyfikatów

### 5.2. Layout

Strona powinna być responsywna i projektowana mobile-first.

Zalecenia:

- maksymalna szerokość treści: około `1120px-1280px`
- czytelne odstępy między sekcjami
- stabilne wysokości kart i bloków tam, gdzie pojawia się dynamiczna treść
- karty z promieniem nie większym niż `8px`, chyba że istniejący design system narzuca inaczej
- bez zagnieżdżania kart w kartach
- sekcje jako pełne pasy lub układy bez ramek, a karty tylko dla powtarzalnych elementów

### 5.3. Typografia

Obecny projekt używa fontu Inter dla tekstu i Geist Mono dla elementów technicznych. Specyfikacja zakłada pozostanie przy tym zestawie, chyba że zostanie świadomie zmieniony.

Wytyczne:

- nagłówki krótkie, mocne, konkretne
- teksty użytkowe bez żargonu technicznego tam, gdzie klient potrzebuje decyzji
- brak skalowania fontu wyłącznie przez viewport width
- letter spacing domyślnie `0`
- hero może używać większej typografii, ale tekst musi mieścić się na mobile

## 6. Komponenty i struktura techniczna

### 6.1. Proponowane komponenty

Implementacja powinna używać małych, kompozycyjnych komponentów:

- `SiteHeader`
- `SiteFooter`
- `MobileNavigation`
- `HeroSection`
- `InfoStrip`
- `ServicesPreview`
- `ServiceCard`
- `FeatureGrid`
- `TestimonialsSection`
- `ContactCta`
- `MapBlock`
- `PageIntro`

Komponenty wspólne powinny zostać umieszczone w `components/`, a komponenty specyficzne dla trasy mogą pozostać blisko danej strony w `app/...`.

### 6.2. Dane treści

Zalecane jest trzymanie podstawowych danych firmy w jednym miejscu, np. `lib/site-data.ts`.

Przykładowy kształt danych:

```ts
export const siteData = {
  name: "[NAZWA_WARSZTATU]",
  phone: "[TELEFON]",
  email: "[EMAIL]",
  address: {
    street: "[ADRES_ULICA_I_NUMER]",
    postalCode: "[KOD_POCZTOWY]",
    city: "[MIASTO]",
  },
  hours: "[GODZINY_OTWARCIA]",
  mapsUrl: "[GOOGLE_MAPS_URL]",
  mapsEmbedUrl: "[GOOGLE_MAPS_EMBED_URL]",
  coordinates: {
    latitude: "[LATITUDE]",
    longitude: "[LONGITUDE]",
  },
}
```

Taki układ ogranicza ryzyko niespójnych danych NAP między podstronami i JSON-LD.

### 6.3. Routing

Wymagane pliki stron:

- `app/page.tsx`
- `app/about/page.tsx`
- `app/services/page.tsx`
- `app/contact/page.tsx`

Wymagane ustawienie języka dokumentu:

- `lang="pl"` w `app/layout.tsx`

## 7. SEO lokalne

Strona ma być przygotowana pod pełne lokalne SEO.

### 7.1. Metadane

Każda podstrona powinna mieć unikalne:

- `title`
- `description`
- Open Graph title
- Open Graph description
- Open Graph image, jeśli dostępna
- canonical URL po ustaleniu domeny

Robocze przykłady:

- `/`: `[NAZWA_WARSZTATU] - warsztat samochodowy, specjalizacja Mercedes`
- `/about`: `O nas - [NAZWA_WARSZTATU]`
- `/services`: `Zakres usług - diagnostyka i mechanika samochodowa`
- `/contact`: `Kontakt - umów wizytę w [NAZWA_WARSZTATU]`

### 7.2. Dane strukturalne

Należy dodać JSON-LD dla lokalnej firmy, preferowany typ:

- `AutoRepair`

Dane powinny zawierać:

- `@context: "https://schema.org"`
- `@type: "AutoRepair"`
- `name`
- `telephone`
- `email`, jeśli podany
- `address`
- `geo`
- `openingHoursSpecification`
- `url`
- `image`, jeśli dostępne
- `sameAs`, jeśli będą profile społecznościowe lub wizytówka Google

Nie należy dodawać ocen `aggregateRating`, jeśli nie ma realnych, publicznie weryfikowalnych opinii.

### 7.3. Google Business Profile

Specyfikacja zakłada przygotowanie treści i danych spójnych z Google Business Profile:

- identyczna nazwa firmy
- identyczny adres
- identyczny telefon
- zgodne godziny otwarcia
- link do mapy
- kategorie usług zgodne z rzeczywistą działalnością

## 8. Dostępność

Wymagany poziom: WCAG 2.2 AA.

Wymagania:

- semantyczna struktura HTML
- jeden główny `h1` na każdej podstronie
- logiczna kolejność nagłówków
- poprawne etykiety linków i przycisków
- widoczne focus states
- kontrast tekstu zgodny z WCAG AA
- obsługa klawiaturą całej nawigacji
- menu mobilne dostępne dla czytników ekranu
- ikony dekoracyjne z `aria-hidden`
- znaczące grafiki z sensownym `alt`
- respektowanie preferencji `prefers-reduced-motion`

Animacje nie mogą być wymagane do zrozumienia treści.

## 9. Performance i Core Web Vitals

Strona powinna być szybka, lekka i stabilna wizualnie.

Cele:

- LCP: maksymalnie 2,5 s
- INP: maksymalnie 200 ms
- CLS: maksymalnie 0,1
- brak ciężkich bibliotek animacyjnych, jeśli efekt da się osiągnąć CSS-em
- obrazy przez `next/image`, gdy są częścią repozytorium lub znane na etapie implementacji
- lazy loading dla mapy i obrazów poza pierwszym ekranem
- zdefiniowane wymiary obrazów, aby uniknąć przesunięć layoutu
- minimalizacja JavaScriptu po stronie klienta

Należy unikać scroll hijackingu i efektów blokujących normalne przewijanie.

## 10. Wymagania dotyczące treści

### 10.1. Język

Cała treść widoczna dla użytkownika ma być po polsku.

Styl:

- krótkie zdania
- konkretne korzyści
- język zrozumiały dla właściciela auta, nie tylko dla mechanika
- bez przesadnych obietnic
- bez deklaracji niepotwierdzonych faktami

### 10.2. Przykładowe komunikaty

Możliwe kierunki nagłówków:

- `Precyzyjny serwis samochodowy ze specjalizacją w Mercedesie`
- `Diagnostyka i mechanika, które zaczynają się od konkretów`
- `Zadzwoń i umów wizytę w warsztacie`

Możliwe CTA:

- `Zadzwoń teraz`
- `Sprawdź zakres usług`
- `Zobacz kontakt`
- `Wyznacz trasę`

## 11. Bezpieczeństwo i prywatność

W pierwszej wersji brak formularza oznacza brak przetwarzania danych osobowych przesyłanych przez stronę.

Jeżeli zostaną dodane zewnętrzne osadzenia lub analityka, należy:

- uwzględnić politykę prywatności
- ograniczyć liczbę zewnętrznych skryptów
- ładować mapę w sposób możliwie lekki
- rozważyć link do mapy zamiast automatycznego iframe, jeśli priorytetem będzie prywatność i performance

## 12. Kryteria akceptacji

Implementacja spełnia specyfikację, gdy:

- istnieją osobne podstrony `/`, `/about`, `/services`, `/contact`
- interfejs jest po polsku, a ścieżki URL są po angielsku
- nagłówek i stopka są spójne na wszystkich podstronach
- główne CTA prowadzi do telefonu przez `tel:`
- nie ma formularza kontaktowego
- strona usług uwzględnia specjalizację Mercedes
- strona nie eksponuje opon ani przygotowania do przeglądu jako osobnych obszarów oferty
- dane NAP są pobierane z jednego źródła danych lub pozostają spójne w całym projekcie
- każda podstrona ma unikalne metadane SEO
- dodano JSON-LD dla `AutoRepair`
- strona jest responsywna na mobile, tablet i desktop
- zachowane są podstawowe wymagania WCAG 2.2 AA
- animacje są subtelne i respektują `prefers-reduced-motion`
- build produkcyjny przechodzi bez błędów

## 13. Plan testów

Przed uznaniem implementacji za gotową należy uruchomić:

```bash
bun run typecheck
bun run lint
bun run build
```

Testy manualne:

- sprawdzić nawigację między wszystkimi trasami
- sprawdzić menu mobilne
- sprawdzić linki `tel:` i `mailto:`, jeśli e-mail jest podany
- sprawdzić link do mapy i osadzenie mapy
- sprawdzić czy nagłówki mieszczą się na ekranach mobilnych
- sprawdzić widoczność focus states
- sprawdzić wygląd w trybie jasnym i ciemnym, jeśli oba tryby pozostają dostępne
- sprawdzić brak fałszywych opinii, ocen i danych firmowych

## 14. Inspiracje i standardy

Inspiracje trendów projektowych:

- Bento/modular UI, mocna typografia i mikrointerakcje: https://line25.com/articles/web-design-trends-2026/
- Typografia jako główny element charakteru marki: https://www.creativebloq.com/design/fonts-typography/breaking-rules-and-bringing-joy-top-typography-trends-for-2026

Standardy jakości:

- WCAG 2.2 według W3C: https://www.w3.org/WAI/standards-guidelines/wcag/
- Core Web Vitals według Google: https://developers.google.com/search/docs/appearance/core-web-vitals
