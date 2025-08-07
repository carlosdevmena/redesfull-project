import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "RedesFull - Monetiza tus redes sociales | Gana USDT y COP",
  description:
    "La primera plataforma Web3 donde puedes ganar USDT y pesos colombianos por interactuar en redes sociales. Likes, seguidores, comentarios - todo tiene valor.",
  keywords: "redes sociales, monetizar, USDT, pesos colombianos, Instagram, TikTok, Facebook, Web3, ganar dinero",
  authors: [{ name: "RedesFull Team" }],
  openGraph: {
    title: "RedesFull - Monetiza tus redes sociales",
    description: "Gana dinero real por interacciones en redes sociales. USDT y pesos colombianos al instante.",
    url: "https://redesfull.com",
    siteName: "RedesFull",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "RedesFull - Monetiza tus redes sociales",
      },
    ],
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RedesFull - Monetiza tus redes sociales",
    description: "Gana USDT y pesos colombianos por interacciones reales en redes sociales",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
