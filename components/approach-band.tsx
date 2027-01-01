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
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="mb-9 max-w-[60ch] sm:mb-14"
        >
          <Eyebrow tone="dark">{t.home.approachEyebrow}</Eyebrow>
          <h2 className="font-serif text-3xl leading-[1.04] font-semibold tracking-tight sm:text-5xl">
            {t.home.approachTitle}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {t.approachPoints.map((pt, i) => (
            <motion.div
              key={pt.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1], delay: i * 0.05 }}
              className="border-t-2 border-gold-light pt-5"
            >
              <h3 className="font-serif text-xl font-semibold sm:text-[22px]">{pt.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-paper/75">{pt.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
