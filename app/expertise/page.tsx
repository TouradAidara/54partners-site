"use client"

import * as React from "react"
import { PageHeader } from "@/components/page-header"
import { ExpertiseCard } from "@/components/expertise-card"
import { useLanguage } from "@/lib/i18n/language-context"

// Former anchors, kept working after the expertises were renamed.
const LEGACY_ANCHORS: Record<string, string> = {
  investissement: "capital-transactions",
  commerce: "trade-supply-chain",
  contentieux: "fiscalite-contentieux",
}

export default function ExpertisePage() {
  const { t } = useLanguage()

  React.useEffect(() => {
    const target = LEGACY_ANCHORS[window.location.hash.slice(1)]
    if (!target) return
    window.history.replaceState(null, "", `#${target}`)
    document.getElementById(target)?.scrollIntoView()
  }, [])

  return (
    <main>
      <PageHeader eyebrow={t.expertisePage.eyebrow} title={t.expertisePage.title} lead={t.expertisePage.lead} />

      <section className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:px-8 sm:py-12 md:gap-7 md:py-14">
        {t.expertises.map((expertise) => (
          <ExpertiseCard key={expertise.id} expertise={expertise} ctaLabel={t.nav.cta} domainsLabel={t.domainsLabel} />
        ))}
      </section>
    </main>
  )
}
