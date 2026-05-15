import type { Metadata } from "next"
import { Montserrat, Zen_Kaku_Gothic_New } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
})

const zenKakuGothicNew = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-zen-kaku-gothic-new",
})

export const metadata: Metadata = {
  title: "Architectural and Urban Space Laboratory | Hosei University",
  description:
    "Architectural and Urban Space Laboratory, Department of Architecture, Hosei University. Research in architecture, urban space, and design practice.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body
        className={`${montserrat.variable} ${zenKakuGothicNew.variable} font-sans antialiased`}
      >
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
