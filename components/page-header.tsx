"use client"

import { motion } from "framer-motion"
import { Eyebrow } from "@/components/eyebrow"

export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string
  title: string
  lead: string
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-16 pb-6 sm:px-8 sm:pt-24 md:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
        className="max-w-[66ch]"
      >
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="font-serif text-4xl leading-[1] font-semibold tracking-tight sm:text-6xl md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">{lead}</p>
      </motion.div>
    </section>
  )
}
