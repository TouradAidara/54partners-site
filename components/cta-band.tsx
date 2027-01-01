"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Eyebrow } from "@/components/eyebrow"
import { cn } from "@/lib/utils"

type CtaBandProps = {
  variant?: "dark" | "light"
  eyebrow?: string
  title: string
  text?: string
  buttonLabel: string
  buttonHref: string
  watermark?: boolean
}

export function CtaBand({
  variant = "dark",
  eyebrow,
  title,
  text,
  buttonLabel,
  buttonHref,
  watermark = false,
}: CtaBandProps) {
  const dark = variant === "dark"

  return (
    <section className={cn("relative overflow-hidden", dark ? "bg-ink text-paper" : "border-t border-line bg-paper")}>
      {dark && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(100% 120% at 85% 0%, rgba(228,199,119,0.18), transparent 55%)",
          }}
        />
      )}
      {watermark && (
        <img
          src="/images/eagle-motif.png"
          alt=""
          className="pointer-events-none absolute top-1/2 left-1/2 w-[min(760px,62vw)] -translate-x-1/2 -translate-y-1/2 opacity-[0.09] mix-blend-screen"
        />
      )}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        className={cn(
          "relative mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 md:py-24 lg:py-28",
        )}
      >
        {eyebrow && (
          <div className="flex justify-center">
            <Eyebrow tone={dark ? "dark" : "light"}>{eyebrow}</Eyebrow>
          </div>
        )}
        <h2
          className={cn(
            "mx-auto max-w-[20ch] font-serif text-3xl leading-[1.06] font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl",
          )}
        >
          {title}
        </h2>
        {text && (
          <p className={cn("mx-auto mt-5 max-w-[56ch] text-base leading-relaxed sm:text-lg", dark ? "text-paper/78" : "text-muted-foreground")}>
            {text}
          </p>
        )}
        <Link
          href={buttonHref}
          className={cn(
            "mt-9 inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-[15px] font-semibold transition-transform hover:-translate-y-0.5",
            dark
              ? "bg-gradient-to-r from-gold-light to-gold text-ink shadow-[0_12px_34px_-14px_rgba(228,199,119,0.6)]"
              : "bg-ink text-paper hover:bg-gold",
          )}
        >
          {buttonLabel}
          <ArrowRight className="size-[18px]" />
        </Link>
      </motion.div>
    </section>
  )
}
