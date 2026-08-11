import type React from "react"
import type { Metadata } from "next"
import { Cormorant_Garamond, Archivo } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LanguageProvider } from "@/lib/i18n/language-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
})

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-archivo",
})

export const metadata: Metadata = {
  title: "54 Partners — Conseil Stratégique, Juridique & Financier",
  description:
    "54 Partners — cabinet de conseil panafricain combinant stratégie, investissement & mobilisation financière, et conseil juridique & fiscal, au service de la performance et de l'impact en Afrique.",
  openGraph: {
    title: "54 Partners — Conseil Stratégique, Juridique & Financier",
    description:
      "54 Partners — cabinet de conseil panafricain combinant stratégie, investissement & mobilisation financière, et conseil juridique & fiscal, au service de la performance et de l'impact en Afrique.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${cormorant.variable} ${archivo.variable} font-sans antialiased`}>
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
