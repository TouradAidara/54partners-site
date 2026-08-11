"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/lib/i18n/language-context"

export function PositioningBand() {
  const { t } = useLanguage()

  return (
    <section className="border-b border-line bg-paper">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20"
      >
        <p className="font-serif text-2xl leading-[1.28] font-medium tracking-tight text-ink text-balance sm:text-4xl">
          {t.home.posText}
        </p>
      </motion.div>
    </section>
  )
}
