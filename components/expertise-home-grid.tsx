"use client"

import { motion } from "framer-motion"
import { Eyebrow } from "@/components/eyebrow"
import { ExpertiseHomeCard } from "@/components/expertise-home-card"
import { useLanguage } from "@/lib/i18n/language-context"

export function ExpertiseHomeGrid() {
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
        <Eyebrow>{t.home.expertiseEyebrow}</Eyebrow>
        <h2 className="font-serif text-3xl leading-[1.04] font-semibold tracking-tight text-balance sm:text-5xl">
          {t.home.expertiseLead}
        </h2>
      </motion.div>

      <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {t.expertises.map((expertise) => (
          <ExpertiseHomeCard
            key={expertise.id}
            expertise={expertise}
            learnMore={t.home.learnMore}
            domainsLabel={t.domainsLabel}
          />
        ))}
      </div>
    </section>
  )
}
