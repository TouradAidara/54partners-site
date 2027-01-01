"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n/language-context"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-white/10 bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-8 sm:pt-20">
        <div className="flex flex-wrap items-start justify-between gap-8 border-b border-white/12 pb-10 sm:pb-14">
          <div className="max-w-[34ch]">
            <Image
              src="/images/logo-dark.png"
              alt="54 Partners"
              width={220}
              height={64}
              className="-ml-1.5 h-16 w-auto"
            />
            <p className="mt-3.5 text-[13.5px] tracking-wide text-paper/65">{t.tagline}</p>
          </div>

          <div className="flex flex-wrap gap-10 sm:gap-16">
            <div className="flex flex-col gap-3">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase">
                {t.footer.site}
              </span>
              <Link href="/" className="text-sm text-paper/80 hover:text-gold-light">
                {t.nav.home}
              </Link>
              <Link href="/expertise" className="text-sm text-paper/80 hover:text-gold-light">
                {t.nav.expertise}
              </Link>
              <Link href="/#secteurs" className="text-sm text-paper/80 hover:text-gold-light">
                {t.nav.sectors}
              </Link>
              <Link href="/insights" className="text-sm text-paper/80 hover:text-gold-light">
                {t.nav.insights}
              </Link>
              <Link href="/#contact" className="text-sm text-paper/80 hover:text-gold-light">
                {t.nav.contact}
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase">
                {t.footer.contactTitle}
              </span>
              <span className="text-sm text-paper/80">Dakar, Sénégal</span>
              <a href="mailto:contact@54partners.africa" className="text-sm text-paper/80 hover:text-gold-light">
                contact@54partners.africa
              </a>
              <span className="text-sm text-paper/80">www.54partners.africa</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-[12.5px] text-paper/50">
          <span>{t.footer.rights}</span>
          <span>{t.footer.made}</span>
        </div>
      </div>
    </footer>
  )
}
