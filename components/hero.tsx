"use client"

import Link from "next/link"
import { motion, type Variants } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] as const, delay },
  }),
}

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 82% 8%, rgba(228,199,119,0.2), transparent 55%), radial-gradient(90% 70% at 0% 100%, rgba(176,138,62,0.14), transparent 60%)",
        }}
      />
      <motion.img
        src="/images/eagle-motif.png"
        alt=""
        className="pointer-events-none absolute top-[9%] right-[-2%] w-[min(640px,54vw)] opacity-[0.14] mix-blend-screen"
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 9, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-16 sm:px-8 sm:pt-32 md:pb-24 lg:pt-36">
        <motion.div initial="hidden" animate="show" custom={0} variants={fadeUp} className="mb-7 flex items-center gap-3.5">
          <span className="h-px w-10 bg-gold-light" aria-hidden="true" />
          <span className="text-[12.5px] font-semibold tracking-[0.24em] text-gold-light uppercase">{t.hero.kicker}</span>
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="show"
          custom={0.08}
          variants={fadeUp}
          className="max-w-[15ch] font-serif text-5xl leading-[0.98] font-semibold tracking-tight sm:text-7xl md:text-8xl"
        >
          {t.hero.t1}
          <br />
          <em className="bg-gradient-to-r from-[#B4903A] via-[#E7CB74] to-[#C79A34] bg-clip-text text-transparent italic">
            {t.hero.t2}
          </em>
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="show"
          custom={0.16}
          variants={fadeUp}
          className="mt-8 max-w-[60ch] text-base leading-relaxed text-paper/82 sm:text-xl"
        >
          {t.hero.lead}
        </motion.p>

        <motion.div initial="hidden" animate="show" custom={0.24} variants={fadeUp} className="mt-10 flex flex-wrap gap-3.5">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-gold-light to-gold px-7 py-4 text-[14.5px] font-semibold text-ink shadow-[0_10px_30px_-12px_rgba(228,199,119,0.6)] transition-transform hover:-translate-y-0.5"
          >
            {t.hero.cta1}
            <ArrowRight className="size-[18px]" />
          </Link>
          <Link
            href="/expertise"
            className="inline-flex items-center gap-2.5 rounded-full border border-paper/28 px-6.5 py-4 text-[14.5px] font-medium text-paper transition-colors hover:border-gold-light hover:bg-paper/5"
          >
            {t.hero.cta2}
          </Link>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.34}
          variants={fadeUp}
          className="mt-14 flex max-w-[64ch] items-baseline gap-4.5 border-t border-paper/14 pt-6 sm:mt-20"
        >
          <span className="bg-gradient-to-r from-gold-light to-gold bg-clip-text font-serif text-4xl leading-none font-bold text-transparent sm:text-6xl">
            54
          </span>
          <p className="text-sm leading-relaxed text-paper/70">{t.hero.note54}</p>
        </motion.div>
      </div>
    </section>
  )
}
