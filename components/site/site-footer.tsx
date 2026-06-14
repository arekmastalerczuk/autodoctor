import Link from "next/link"
import { Clock, Mail, MapPin, Phone } from "lucide-react"

import { siteData, siteNavItems } from "@/lib/site-data"
import { BrandLogo } from "@/components/site/brand-logo"

export function SiteFooter() {
  const currentYear = new Date().getFullYear()
  const footerLinkClass =
    "transition-colors duration-200 hover:text-lime-900 hover:underline hover:decoration-lime-600 hover:underline-offset-4 dark:hover:text-lime-100 dark:hover:decoration-lime-200"
  const contactLinkClass =
    "group flex items-start gap-3 text-muted-foreground transition-colors duration-200 hover:text-lime-950 dark:hover:text-lime-100"
  const contactIconClass =
    "mt-0.5 size-4 shrink-0 text-lime-700 transition-colors duration-200 group-hover:text-lime-900 dark:text-lime-200 dark:group-hover:text-lime-100"

  return (
    <footer className="border-t border-border bg-muted/45">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.2fr_0.8fr_1fr] lg:px-8">
        <div>
          <Link
            href="/"
            className="block w-52"
            aria-label={`${siteData.name} - strona główna`}
          >
            <BrandLogo sizes="208px" />
          </Link>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
            Diagnostyka, naprawa i obsługa samochodów w{" "}
            {siteData.address.cityLocative}, ze szczególnym doświadczeniem w
            marce Mercedes.
          </p>
        </div>

        <nav aria-label="Nawigacja w stopce">
          <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Strona
          </p>
          <ul className="mt-4 space-y-3">
            {siteNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`text-sm font-medium text-foreground ${footerLinkClass}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/privacy"
                className={`text-sm font-medium text-foreground ${footerLinkClass}`}
              >
                Polityka prywatności
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Kontakt
          </p>
          <ul className="mt-4 space-y-4 text-sm">
            <li>
              <Link href={siteData.phoneHref} className={contactLinkClass}>
                <Phone className={contactIconClass} />
                <span>{siteData.phone}</span>
              </Link>
            </li>
            <li>
              <Link href={siteData.emailHref} className={contactLinkClass}>
                <Mail className={contactIconClass} />
                <span>{siteData.email}</span>
              </Link>
            </li>
            <li>
              <Link
                href={siteData.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={contactLinkClass}
              >
                <MapPin className={contactIconClass} />
                <span>{siteData.address.full}</span>
              </Link>
            </li>
            <li className="flex items-start gap-3 text-muted-foreground transition hover:text-foreground">
              <Clock className="mt-0.5 size-4 shrink-0 text-lime-700 dark:text-lime-200" />
              <span>{siteData.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>
            &copy; {currentYear} {siteData.defaultName}. Wszelkie prawa
            zastrzeżone.
          </p>
          <p>
            Projekt i realizacja:{" "}
            <Link
              href={siteData.creator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline-offset-4 transition hover:text-primary hover:underline"
            >
              {siteData.creator.name}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
