"use client"

import { PageHeader } from "@/components/page-header"
import { useLanguage } from "@/lib/i18n/language-context"

export default function InsightsPage() {
  const { t } = useLanguage()

  return (
    <main className="pb-16 sm:pb-24 md:pb-28">
      <PageHeader title={t.insightsPage.title} lead={t.insightsPage.lead} />
    </main>
  )
}
