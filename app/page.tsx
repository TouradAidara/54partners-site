"use client"

import { Hero } from "@/components/hero"
import { PositioningBand } from "@/components/positioning-band"
import { PillarsGrid } from "@/components/pillars-grid"
import { ApproachBand } from "@/components/approach-band"
import { ClientsGrid } from "@/components/clients-grid"
import { ValuesGrid } from "@/components/values-grid"
import { CtaBand } from "@/components/cta-band"
import { useLanguage } from "@/lib/i18n/language-context"

export default function Home() {
  const { t } = useLanguage()

  return (
    <main>
      <Hero />
      <PositioningBand />
      <PillarsGrid />
      <ApproachBand />
      <ClientsGrid />
      <ValuesGrid />
      <CtaBand variant="dark" title={t.home.ctaTitle} text={t.home.ctaText} buttonLabel={t.home.ctaBtn} buttonHref="/contact" />
    </main>
  )
}
