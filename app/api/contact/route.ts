import { NextResponse } from "next/server"
import { Resend } from "resend"
import { contactSchema } from "@/lib/validation/contact-schema"

export const runtime = "nodejs"

const TO_EMAIL = "contact@54partners.africa"
const FROM_EMAIL = "54 Partners <contact-form@54partners.africa>"

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request body" }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, message: "Validation failed", errors: parsed.error.flatten() },
      { status: 400 },
    )
  }

  // Honeypot: real visitors never fill this hidden field.
  if (parsed.data.company_website) {
    // Pretend success so bots don't learn the honeypot rejected them.
    return NextResponse.json({ success: true })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set — contact form cannot send email")
    return NextResponse.json({ success: false, message: "Email service not configured" }, { status: 500 })
  }

  const { name, email, org, message } = parsed.data
  const subject =
    typeof (body as Record<string, unknown>)?.subject === "string"
      ? (body as Record<string, string>).subject
      : "New contact form submission — 54partners.africa"

  const resend = new Resend(apiKey)

  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: TO_EMAIL,
    replyTo: email,
    subject,
    html: `
      <div style="font-family: sans-serif; font-size: 15px; line-height: 1.6; color: #12151A;">
        <p><strong>Nom / Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Organisation:</strong> ${escapeHtml(org || "—")}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    `,
  })

  if (error) {
    console.error("Resend error:", error)
    return NextResponse.json({ success: false, message: "Failed to send email" }, { status: 502 })
  }

  return NextResponse.json({ success: true })
}

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}
