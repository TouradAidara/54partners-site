"use client"

import { PageHeader } from "@/components/page-header"
import { ClientRow } from "@/components/client-row"
import { CtaBand } from "@/components/cta-band"
import { useLanguage } from "@/lib/i18n/language-context"

export default function ClientsPage() {
  const { t } = useLanguage()

  return (
    <main>
      <PageHeader eyebrow={t.clientsPage.eyebrow} title={t.clientsPage.title} lead={t.clientsPage.lead} />

      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12 md:py-14">
        {t.clients.map((client) => (
          <ClientRow key={client.num} client={client} />
        ))}
        <div className="border-t border-line" />
      </section>

      <CtaBand variant="light" title={t.home.ctaTitle} buttonLabel={t.home.ctaBtn} buttonHref="/contact" />
    </main>
  )
}
