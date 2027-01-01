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
  title: "54 Partners | Partenaire de confiance du secteur privé en Afrique",
  description:
    "Cabinet fondé à Dakar. 54 Partners structure, réalise et protège vos transactions en Afrique\u00A0: investissement, commerce et contentieux administratifs.",
  openGraph: {
    title: "54 Partners | Partenaire de confiance du secteur privé en Afrique",
    description:
      "Cabinet fondé à Dakar. 54 Partners structure, réalise et protège vos transactions en Afrique\u00A0: investissement, commerce et contentieux administratifs.",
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
