"use client"

import { Hero } from "@/components/hero"
import { VisionBand } from "@/components/vision-band"
import { ExpertiseHomeGrid } from "@/components/expertise-home-grid"
import { SectorsGrid } from "@/components/sectors-grid"
import { ApproachBand } from "@/components/approach-band"
import { CtaBand } from "@/components/cta-band"
import { ContactSection } from "@/components/contact-section"
import { useLanguage } from "@/lib/i18n/language-context"

export default function Home() {
  const { t } = useLanguage()

  return (
    <main>
      <Hero />
      <VisionBand />
      <ExpertiseHomeGrid />
      <SectorsGrid />
      <ApproachBand />
      <CtaBand variant="dark" title={t.home.closingText} buttonLabel={t.nav.cta} buttonHref="/#contact" />
      <ContactSection />
    </main>
  )
}
