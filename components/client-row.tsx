"use client"

import { motion } from "framer-motion"
import type { ClientCategory } from "@/lib/i18n/dictionary"

export function ClientRow({ client }: { client: ClientCategory }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="grid grid-cols-1 items-baseline gap-3 border-t border-line py-8 sm:grid-cols-[auto_1fr] sm:gap-14 sm:py-12 lg:gap-20 lg:py-14"
    >
      <span className="font-serif text-6xl leading-[0.9] font-medium text-gold/50 sm:text-7xl lg:text-8xl">
        {client.num}
      </span>
      <div className="max-w-[70ch]">
        <h2 className="font-serif text-2xl leading-[1.05] font-semibold text-ink sm:text-4xl">{client.title}</h2>
        <p className="mt-3.5 text-[15px] leading-relaxed text-muted-foreground sm:text-lg">{client.desc}</p>
      </div>
    </motion.div>
  )
}
