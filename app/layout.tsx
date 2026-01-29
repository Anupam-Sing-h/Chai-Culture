import React from "react"
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif"
});

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: 'Chai Culture | Brew the Royal Tradition',
  description: 'Premium instant chai tea premix inspired by royal Indian households. Experience the authentic taste of tradition with Chai Culture.',
  keywords: ['chai', 'tea', 'indian chai', 'premium tea', 'instant chai', 'royal tradition'],
  openGraph: {
    title: 'Chai Culture | Brew the Royal Tradition',
    description: 'Premium instant chai tea premix inspired by royal Indian households.',
    type: 'website',
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#1a0f0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
