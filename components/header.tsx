"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

export function Header() {
  const { t, lang, toggleLang } = useLanguage()
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/expertise", label: t.nav.expertise },
    { href: "/#secteurs", label: t.nav.sectors },
    { href: "/insights", label: t.nav.insights },
    { href: "/#contact", label: t.nav.contact },
  ]

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
      <nav className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="54 Partners" className="flex items-center">
          <Image src="/images/logo-light.png" alt="54 Partners" width={160} height={56} className="h-11 w-auto" priority />
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden items-center gap-6 lg:flex lg:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1.5 text-[13.5px] tracking-wide text-ink transition-colors hover:text-gold",
                  isActive(item.href) && "after:absolute after:-bottom-0.5 after:left-0 after:right-0 after:h-0.5 after:bg-gold",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleLang}
            title="Language"
            className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs tracking-wide text-muted-foreground transition-colors hover:border-gold sm:flex"
          >
            <b className="font-bold text-ink">{lang === "fr" ? "FR" : "EN"}</b>
            <span className="opacity-50">/</span>
            <span>{lang === "fr" ? "EN" : "FR"}</span>
          </button>

          <Link
            href="/#contact"
            className="hidden items-center rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap text-paper transition-colors hover:bg-gold sm:inline-flex"
          >
            {t.nav.cta}
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Menu"
            className="flex size-9 items-center justify-center rounded-full border border-line lg:hidden"
          >
            <Menu className="size-4" />
          </button>
        </div>
      </nav>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-full border-line bg-paper sm:max-w-xs">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <div className="flex flex-col gap-1 px-6 pt-14">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "border-b border-line py-3.5 text-[15px] text-ink",
                  isActive(item.href) && "text-gold",
                )}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={toggleLang}
              className="mt-5 flex w-fit items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs tracking-wide text-muted-foreground"
            >
              <b className="font-bold text-ink">{lang === "fr" ? "FR" : "EN"}</b>
              <span className="opacity-50">/</span>
              <span>{lang === "fr" ? "EN" : "FR"}</span>
            </button>
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex w-fit items-center rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-paper"
            >
              {t.nav.cta}
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
