"use client"

import { PageHeader } from "@/components/page-header"
import { ExpertiseCard } from "@/components/expertise-card"
import { CtaBand } from "@/components/cta-band"
import { useLanguage } from "@/lib/i18n/language-context"

export default function ExpertisePage() {
  const { t } = useLanguage()

  return (
    <main>
      <PageHeader eyebrow={t.expertise.eyebrow} title={t.expertise.title} lead={t.expertise.lead} />

      <section className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:px-8 sm:py-12 md:gap-7 md:py-14">
        {t.pillars.map((pillar) => (
          <ExpertiseCard key={pillar.num} pillar={pillar} />
        ))}
      </section>

      <CtaBand
        variant="dark"
        watermark
        eyebrow={t.expertise.integratedEyebrow}
        title={t.expertise.integratedTitle}
        text={t.expertise.integratedText}
        buttonLabel={t.nav.cta}
        buttonHref="/contact"
      />
    </main>
  )
}
