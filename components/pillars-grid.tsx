"use client"

import { motion } from "framer-motion"
import { Eyebrow } from "@/components/eyebrow"
import { PillarCard } from "@/components/pillar-card"
import { useLanguage } from "@/lib/i18n/language-context"

export function PillarsGrid() {
  const { t } = useLanguage()

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        className="mb-9 max-w-[60ch] sm:mb-14"
      >
        <Eyebrow>{t.home.pillarsEyebrow}</Eyebrow>
        <h2 className="font-serif text-3xl leading-[1.04] font-semibold tracking-tight sm:text-5xl">
          {t.home.pillarsTitle}
        </h2>
        <p className="mt-3.5 text-base leading-relaxed text-muted-foreground">{t.home.pillarsLead}</p>
      </motion.div>

      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {t.pillars.map((pillar) => (
          <PillarCard key={pillar.num} pillar={pillar} learnMore={t.home.learnMore} />
        ))}
      </div>
    </section>
  )
}
