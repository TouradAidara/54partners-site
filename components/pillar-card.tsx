"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import type { Pillar } from "@/lib/i18n/dictionary"

export function PillarCard({ pillar, learnMore }: { pillar: Pillar; learnMore: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <Link
        href="/expertise"
        className="flex h-full min-h-[280px] flex-col rounded-lg border border-line bg-paper p-7 transition-all hover:border-gold hover:shadow-[0_24px_50px_-34px_rgba(18,21,26,0.4)] sm:p-8"
      >
        <span className="bg-gradient-to-br from-gold to-gold-light bg-clip-text font-serif text-4xl leading-none font-bold text-transparent sm:text-5xl">
          {pillar.num}
        </span>
        <h3 className="mt-5 font-serif text-xl leading-snug font-semibold text-ink sm:text-2xl">{pillar.title}</h3>
        <p className="mt-3 mb-5 flex-1 text-[14.5px] leading-relaxed text-muted-foreground">{pillar.short}</p>
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-gold-dark uppercase">
          {learnMore}
          <ArrowRight className="size-4" />
        </span>
      </Link>
    </motion.div>
  )
}
