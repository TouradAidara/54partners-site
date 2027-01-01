"use client"

import { PageHeader } from "@/components/page-header"
import { ExpertiseCard } from "@/components/expertise-card"
import { useLanguage } from "@/lib/i18n/language-context"

export default function ExpertisePage() {
  const { t } = useLanguage()

  return (
    <main>
      <PageHeader eyebrow={t.expertisePage.eyebrow} title={t.expertisePage.title} lead={t.expertisePage.lead} />

      <section className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:px-8 sm:py-12 md:gap-7 md:py-14">
        {t.expertises.map((expertise) => (
          <ExpertiseCard key={expertise.id} expertise={expertise} ctaLabel={t.nav.cta} />
        ))}
      </section>
    </main>
  )
}
