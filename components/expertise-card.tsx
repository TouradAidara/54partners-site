"use client"

import { motion } from "framer-motion"
import type { Pillar } from "@/lib/i18n/dictionary"

export function ExpertiseCard({ pillar }: { pillar: Pillar }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="grid grid-cols-1 gap-6 rounded-[10px] border border-line bg-paper p-7 sm:p-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14 lg:p-13"
    >
      <div>
        <span className="block bg-gradient-to-br from-gold to-gold-light bg-clip-text font-serif text-6xl leading-[0.9] font-bold text-transparent sm:text-8xl">
          {pillar.num}
        </span>
        <h2 className="mt-4.5 font-serif text-2xl leading-[1.06] font-semibold text-ink sm:text-[38px]">
          {pillar.title}
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{pillar.desc}</p>
      </div>

      <div className="self-center">
        {pillar.items.map((item) => (
          <div key={item} className="flex items-start gap-4 border-t border-line py-3.5">
            <span className="mt-2 size-1.5 flex-none rotate-45 rounded-full bg-gold" aria-hidden="true" />
            <span className="text-[15px] leading-snug text-ink">{item}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
