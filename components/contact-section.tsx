"use client"

import { motion } from "framer-motion"
import { Eyebrow } from "@/components/eyebrow"
import { ContactForm } from "@/components/contact-form"
import { useLanguage } from "@/lib/i18n/language-context"

export function ContactSection() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="scroll-mt-20 border-t border-line bg-paper">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2 md:gap-16 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <Eyebrow>{t.contact.eyebrow}</Eyebrow>
          <h2 className="font-serif text-4xl leading-[1.02] font-semibold tracking-tight sm:text-6xl">
            {t.contact.title}
          </h2>
          <p className="mt-5.5 max-w-[46ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.contact.lead}
          </p>

          <div className="mt-9 flex flex-col">
            <div className="flex gap-4 border-t border-line py-4.5">
              <span className="min-w-25 pt-0.5 text-[11.5px] font-semibold tracking-[0.16em] text-gold-dark uppercase">
                {t.contact.cityLabel}
              </span>
              <span className="text-base text-ink">Dakar, Sénégal</span>
            </div>
            <div className="flex gap-4 border-t border-line py-4.5">
              <span className="min-w-25 pt-0.5 text-[11.5px] font-semibold tracking-[0.16em] text-gold-dark uppercase">
                E-mail
              </span>
              <a href="mailto:contact@54partners.africa" className="border-b border-line text-base text-ink hover:text-gold">
                contact@54partners.africa
              </a>
            </div>
            <div className="flex gap-4 border-y border-line py-4.5">
              <span className="min-w-25 pt-0.5 text-[11.5px] font-semibold tracking-[0.16em] text-gold-dark uppercase">
                Web
              </span>
              <span className="text-base text-ink">www.54partners.africa</span>
            </div>
          </div>
        </motion.div>

        <ContactForm />
      </div>
    </section>
  )
}
