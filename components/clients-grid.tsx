"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Eyebrow } from "@/components/eyebrow"
import { useLanguage } from "@/lib/i18n/language-context"

export function ClientsGrid() {
  const { t } = useLanguage()

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        className="mb-8 flex flex-wrap items-end justify-between gap-5 sm:mb-11"
      >
        <div>
          <Eyebrow>{t.home.clientsEyebrow}</Eyebrow>
          <h2 className="font-serif text-3xl leading-[1.04] font-semibold tracking-tight sm:text-5xl">
            {t.home.clientsTitle}
          </h2>
        </div>
        <Link
          href="/clients"
          className="inline-flex items-center gap-2 border-b border-gold pb-1.5 text-[13px] font-semibold tracking-wide text-gold-dark transition-all hover:gap-3"
        >
          {t.home.allClients}
          <ArrowRight className="size-4" />
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5">
        {t.clients.map((c, i) => (
          <motion.div
            key={c.num}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1], delay: i * 0.05 }}
            className="flex gap-5 rounded-lg border border-line bg-paper p-7 sm:p-8"
          >
            <span className="min-w-13 font-serif text-3xl leading-none font-medium text-gold/55 sm:text-4xl">
              {c.num}
            </span>
            <div>
              <h3 className="font-serif text-xl font-semibold text-ink sm:text-2xl">{c.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted-foreground">{c.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
