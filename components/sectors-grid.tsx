"use client"

import { motion } from "framer-motion"
import { Eyebrow } from "@/components/eyebrow"
import { useLanguage } from "@/lib/i18n/language-context"

export function SectorsGrid() {
  const { t } = useLanguage()

  return (
    <section id="secteurs" className="border-t border-line bg-paper scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="mb-9 sm:mb-14"
        >
          <Eyebrow>{t.home.sectorsEyebrow}</Eyebrow>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {t.sectors.map((sector, i) => (
            <motion.div
              key={sector.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1], delay: i * 0.05 }}
              className="border-t-2 border-gold pt-5"
            >
              <h3 className="font-serif text-xl font-semibold text-ink sm:text-[25px]">{sector.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{sector.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
