"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { contactSchema, type ContactInput } from "@/lib/validation/contact-schema"
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_ENDPOINT } from "@/lib/web3forms"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

type Status = "idle" | "sending" | "sent" | "error"

export function ContactForm() {
  const { t } = useLanguage()
  const [status, setStatus] = React.useState<Status>("idle")

  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", org: "", message: "", company_website: "" },
  })

  async function onSubmit(values: ContactInput) {
    // Honeypot: real visitors never fill this hidden field. Pretend success
    // so bots don't learn they were filtered out.
    if (values.company_website) {
      setStatus("sent")
      form.reset()
      return
    }

    setStatus("sending")
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: t.contact.formSubject,
          name: values.name,
          email: values.email,
          org: values.org || "—",
          message: values.message,
        }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setStatus("sent")
        form.reset()
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1], delay: 0.08 }}
      className="relative overflow-hidden rounded-xl bg-ink p-7 text-paper sm:p-11"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(90% 80% at 100% 0%, rgba(228,199,119,0.16), transparent 55%)" }}
      />

      {status === "sent" ? (
        <div className="relative flex min-h-[360px] flex-col justify-center text-center">
          <span className="bg-gradient-to-r from-gold-light to-gold bg-clip-text font-serif text-5xl leading-none font-bold text-transparent">
            54
          </span>
          <h2 className="mt-4.5 font-serif text-[34px] font-semibold">{t.contact.sentTitle}</h2>
          <p className="mx-auto mt-3 max-w-[38ch] text-base leading-relaxed text-paper/80">{t.contact.sentText}</p>
        </div>
      ) : (
        <div className="relative">
          <h2 className="mb-6.5 font-serif text-2xl font-semibold sm:text-[32px]">{t.contact.formTitle}</h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11.5px] font-semibold tracking-[0.12em] text-gold-light uppercase">
                      {t.contact.formName}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t.contact.phName}
                        className="border-paper/18 bg-paper/6 text-paper placeholder:text-paper/40 focus-visible:border-gold-light focus-visible:ring-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11.5px] font-semibold tracking-[0.12em] text-gold-light uppercase">
                      {t.contact.formEmail}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder={t.contact.phEmail}
                        className="border-paper/18 bg-paper/6 text-paper placeholder:text-paper/40 focus-visible:border-gold-light focus-visible:ring-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="org"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11.5px] font-semibold tracking-[0.12em] text-gold-light uppercase">
                      {t.contact.formOrg}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t.contact.phOrg}
                        className="border-paper/18 bg-paper/6 text-paper placeholder:text-paper/40 focus-visible:border-gold-light focus-visible:ring-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[11.5px] font-semibold tracking-[0.12em] text-gold-light uppercase">
                      {t.contact.formMsg}
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        rows={3}
                        placeholder={t.contact.phMsg}
                        className="border-paper/18 bg-paper/6 text-paper placeholder:text-paper/40 focus-visible:border-gold-light focus-visible:ring-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Honeypot — hidden from real visitors, bots tend to fill every field */}
              <FormField
                control={form.control}
                name="company_website"
                render={({ field }) => (
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    className="absolute left-[-9999px]"
                    aria-hidden="true"
                    {...field}
                  />
                )}
              />

              {status === "error" && <p className="text-[13.5px] leading-relaxed text-[#e7a674]">{t.contact.formError}</p>}

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-2 inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold-light to-gold px-6 py-4 text-[15px] font-semibold text-ink transition-transform hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60"
              >
                {status === "sending" ? t.contact.formSending : t.contact.formBtn}
                {status !== "sending" && <ArrowRight className="size-5" />}
              </button>
            </form>
          </Form>
        </div>
      )}
    </motion.div>
  )
}
