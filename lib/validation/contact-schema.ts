import { z } from "zod"

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(200),
  email: z.string().trim().email("Invalid email address").max(200),
  org: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Message is too short").max(5000),
  // Honeypot: real users never fill this (hidden from the visible form).
  // Any non-empty value here means a bot submitted the form.
  company_website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
})

export type ContactInput = z.infer<typeof contactSchema>
