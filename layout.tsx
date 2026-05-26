import type { Metadata } from "next"
import { Playfair_Display, Cormorant_Garamond, Nunito_Sans } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
})

const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "600", "700", "800"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Builder in Bloom™ — Build with God. Bloom with Purpose.",
  description:
    "A faith-rooted lifestyle and transformational experience for creators, visionaries, leaders, and builders who want to grow spiritually, personally, and creatively while building a life that honors God.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${cormorant.variable} ${nunito.variable} font-nunito antialiased bg-cream`}
      >
        {children}
      </body>
    </html>
  )
}
