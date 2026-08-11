"use client"

import { motion } from "framer-motion"
import { Eyebrow } from "@/components/eyebrow"
import { useLanguage } from "@/lib/i18n/language-context"

export function ApproachBand() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <img
        src="/images/eagle-motif.png"
        alt=""
        className="pointer-events-none absolute bottom-[2%] left-[-3%] w-[min(580px,48vw)] opacity-10 mix-blend-screen"
      />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2 md:py-28 md:gap-16 md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <Eyebrow tone="dark">{t.home.approachEyebrow}</Eyebrow>
          <h2 className="font-serif text-3xl leading-[1.04] font-semibold tracking-tight sm:text-5xl">
            {t.home.approachTitle}
          </h2>
          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-paper/78">{t.home.approachText}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1], delay: 0.12 }}
          className="flex flex-col"
        >
          {t.approachPoints.map((pt) => (
            <div key={pt.n} className="flex items-center gap-5 border-t border-paper/16 py-5">
              <span className="min-w-11 font-serif text-xl font-semibold text-gold-light">{pt.n}</span>
              <span className="font-serif text-lg font-semibold sm:text-xl">{pt.label}</span>
            </div>
          ))}
          <div className="border-t border-paper/16" />
        </motion.div>
      </div>
    </section>
  )
}
