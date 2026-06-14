"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Phone } from "lucide-react"

import { ThemeToggle } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { BrandLogo } from "@/components/site/brand-logo"
import { siteData, siteNavItems } from "@/lib/site-data"
import { cn } from "@/lib/utils"

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === href
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

function navLinkClassName(isActive: boolean, isMobile = false) {
  return cn(
    isMobile
      ? "block rounded-xl px-4 py-3 text-sm font-medium transition"
      : "rounded-full px-4 py-2 text-sm font-medium transition",
    isActive
      ? "bg-primary text-primary-foreground"
      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
    isMobile && !isActive && "text-muted-foreground"
  )
}

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/75 backdrop-blur-sm">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 lg:px-8"
        aria-label="Główna nawigacja"
      >
        <Link
          href="/"
          className="block w-40 shrink-0 sm:w-48"
          aria-label={`${siteData.name} - strona główna`}
        >
          <BrandLogo priority sizes="(max-width: 640px) 160px, 192px" />
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-border/70 bg-muted/35 p-1 md:flex">
          {siteNavItems.map((item) => {
            const isActive = isActivePath(pathname, item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={navLinkClassName(isActive)}
              >
                {item.label}
              </Link>
            )
          })}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button asChild className="rounded-full px-5">
            <Link href={siteData.phoneHref}>
              <Phone className="size-4" />
              Zadzwoń teraz
            </Link>
          </Button>
          <ThemeToggle className="rounded-full border border-border/70 bg-muted/35 text-foreground hover:bg-accent hover:text-accent-foreground" />
        </div>

        <details className="group relative md:hidden">
          <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-xl border border-border/70 bg-muted/35 text-foreground transition hover:bg-accent hover:text-accent-foreground [&::-webkit-details-marker]:hidden">
            <Menu className="size-5" />
            <span className="sr-only">Otwórz menu</span>
          </summary>
          <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-border bg-card p-2 text-card-foreground shadow-2xl shadow-foreground/20">
            {siteNavItems.map((item) => {
              const isActive = isActivePath(pathname, item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={navLinkClassName(isActive, true)}
                >
                  {item.label}
                </Link>
              )
            })}
            <Button asChild className="mt-2 w-full rounded-xl">
              <Link href={siteData.phoneHref}>
                <Phone className="size-4" />
                Zadzwoń teraz
              </Link>
            </Button>
            <ThemeToggle className="mt-2 w-full rounded-xl border border-border bg-muted/60 text-foreground hover:bg-accent hover:text-accent-foreground" />
          </div>
        </details>
      </nav>
    </header>
  )
}
