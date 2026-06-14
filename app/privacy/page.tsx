import type { Metadata } from "next"
import Link from "next/link"

import { siteData } from "@/lib/site-data"

export const metadata: Metadata = {
  title: `Polityka prywatności | ${siteData.defaultName}`,
  description: `Polityka prywatności strony ${siteData.defaultName}. Informacje o kontakcie, linkach zewnętrznych, preferencji motywu i podstawowych zasadach przetwarzania danych.`,
}

const sections = [
  {
    title: "Administrator danych",
    content: [
      `Administratorem danych osobowych jest ${siteData.legalName}, ${siteData.address.full}.`,
      `W sprawach dotyczących danych osobowych można skontaktować się mailowo pod adresem ${siteData.email} albo telefonicznie pod numerem ${siteData.phone}.`,
    ],
  },
  {
    title: "Kontakt telefoniczny i mailowy",
    content: [
      "Strona nie posiada formularza kontaktowego. Dane osobowe mogą zostać przekazane dobrowolnie dopiero wtedy, gdy użytkownik zadzwoni, wyśle wiadomość e-mail albo skorzysta z innego kanału kontaktu poza samą stroną.",
      "Takie dane są wykorzystywane w celu odpowiedzi na zapytanie, umówienia wizyty, obsługi sprawy klienta oraz dochodzenia lub obrony ewentualnych roszczeń.",
    ],
  },
  {
    title: "Analityka, marketing i pliki cookies",
    content: [
      "W obecnej wersji strona nie korzysta z Google Analytics, Meta Pixel, reCAPTCHA ani innych marketingowych narzędzi śledzących.",
      "Strona nie wymaga banera cookies, ponieważ nie zapisuje marketingowych ani analitycznych plików cookies. Jeżeli w przyszłości zostaną dodane takie narzędzia, polityka prywatności zostanie zaktualizowana.",
    ],
  },
  {
    title: "Preferencja motywu",
    content: [
      "Strona może zapisać w pamięci przeglądarki preferencję jasnego albo ciemnego motywu pod kluczem autodoctor-theme.",
      "Ten zapis służy wyłącznie wygodzie korzystania ze strony i pozostaje lokalnie w przeglądarce użytkownika.",
    ],
  },
  {
    title: "Mapa i linki zewnętrzne",
    content: [
      "Mapa widoczna na stronie kontaktowej jest lokalnym obrazem i nie powoduje automatycznego ładowania Google Maps przy wejściu na stronę.",
      "Kliknięcie linku do Google Maps przenosi użytkownika do zewnętrznej usługi Google. Od tego momentu zastosowanie mają zasady prywatności Google.",
    ],
  },
  {
    title: "Logi techniczne",
    content: [
      "Podczas korzystania ze strony serwer lub dostawca hostingu może zapisywać standardowe logi techniczne, takie jak adres IP, data i godzina żądania, adres odwiedzonej strony, typ przeglądarki oraz informacje o błędach.",
      "Logi techniczne służą utrzymaniu bezpieczeństwa, diagnozowaniu problemów i zapewnieniu prawidłowego działania strony.",
    ],
  },
  {
    title: "Prawa użytkownika",
    content: [
      "Osobie, której dane dotyczą, przysługuje prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia danych, sprzeciwu oraz cofnięcia zgody, jeżeli przetwarzanie odbywa się na podstawie zgody.",
      "Użytkownik ma także prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych.",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-4xl px-5 py-14 lg:px-8 lg:py-20">
        <p className="text-sm font-semibold tracking-[0.2em] text-lime-800 uppercase dark:text-lime-100">
          Prywatność
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-balance sm:text-5xl">
          Polityka prywatności
        </h1>
        <p className="mt-5 text-base leading-8 text-muted-foreground">
          Poniżej znajdują się najważniejsze informacje o tym, kiedy i w jakim
          zakresie strona {siteData.defaultName} może wiązać się z
          przetwarzaniem danych osobowych.
        </p>

        <div className="mt-12 space-y-8">
          {sections.map((section) => (
            <section
              key={section.title}
              className="border-t border-border pt-8"
              aria-labelledby={`privacy-${section.title
                .toLowerCase()
                .replace(/\s/g, "-")}`}
            >
              <h2
                id={`privacy-${section.title.toLowerCase().replace(/\s/g, "-")}`}
                className="text-2xl font-semibold text-foreground"
              >
                {section.title}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-8 text-muted-foreground">
                {section.content.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-md border border-border bg-card p-6 text-card-foreground">
          <p className="text-sm leading-7 text-muted-foreground">
            Polityka prywatności ma charakter informacyjny i dotyczy obecnej
            wersji strony. W przypadku pytań skontaktuj się z&nbsp;warsztatem:{" "}
            <Link
              href={siteData.emailHref}
              className="font-medium text-foreground underline-offset-4 transition hover:text-lime-900 hover:underline dark:hover:text-lime-100"
            >
              {siteData.email}
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
