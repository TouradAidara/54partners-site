"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import type { Expertise } from "@/lib/i18n/dictionary"

export function ExpertiseCard({
  expertise,
  ctaLabel,
  domainsLabel,
}: {
  expertise: Expertise
  ctaLabel: string
  domainsLabel: string
}) {
  return (
    <motion.div
      id={expertise.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="scroll-mt-24 grid grid-cols-1 gap-6 rounded-[10px] border border-line bg-paper p-7 sm:p-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14 lg:p-13"
    >
      <div>
        <span className="block bg-gradient-to-br from-gold to-gold-light bg-clip-text font-serif text-6xl leading-[0.9] font-bold text-transparent sm:text-8xl">
          {expertise.num}
        </span>
        <h2 className="mt-4.5 font-serif text-2xl leading-[1.06] font-semibold text-ink sm:text-[34px]">
          {expertise.title}
        </h2>
        {expertise.subtitle && (
          <p className="mt-1 font-serif text-base italic text-gold-dark sm:text-lg">{expertise.subtitle}</p>
        )}
        <p className="mt-4 text-[15px] leading-relaxed font-medium text-ink">{expertise.promise}</p>
        <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">
          <span className="font-semibold text-ink">{domainsLabel}</span> {expertise.domains}
        </p>
        <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{expertise.audience}</p>
      </div>

      <div className="flex flex-col">
        <div className="self-center">
          {expertise.services.map((service) => (
            <div key={service.label} className="flex items-start gap-4 border-t border-line py-3.5">
              <span className="mt-2 size-1.5 flex-none rotate-45 rounded-full bg-gold" aria-hidden="true" />
              <span className="text-[15px] leading-snug text-ink">
                <strong className="font-semibold">{service.label}</strong> {service.desc}
              </span>
            </div>
          ))}
          <div className="border-t border-line" />
        </div>

        <Link
          href="/#contact"
          className="mt-6 inline-flex w-fit items-center gap-2 self-center text-xs font-semibold tracking-[0.14em] text-gold-dark uppercase transition-all hover:gap-3 md:self-end"
        >
          {ctaLabel}
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </motion.div>
  )
}
