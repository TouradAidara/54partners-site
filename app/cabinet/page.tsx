"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { useLanguage } from "@/lib/i18n/language-context"

export default function CabinetPage() {
  const { t } = useLanguage()

  return (
    <main>
      <PageHeader eyebrow={t.cabinet.eyebrow} title={t.cabinet.title} lead={t.cabinet.p1} />

      <motion.section
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1], delay: 0.08 }}
        className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24 md:pb-28"
      >
        <p className="max-w-[66ch] text-base leading-relaxed text-muted-foreground sm:text-lg">{t.cabinet.p2}</p>

        <Link
          href="/contact"
          className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-4 text-[14.5px] font-semibold text-paper transition-transform hover:-translate-y-0.5 hover:bg-gold"
        >
          {t.nav.cta}
          <ArrowRight className="size-[18px]" />
        </Link>
      </motion.section>
    </main>
  )
}
