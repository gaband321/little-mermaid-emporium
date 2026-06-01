import type { Metadata } from 'next'
import { Cormorant_Garamond, Nunito } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'], variable: '--font-cormorant', display: 'swap',
  weight: ['300', '400', '500', '600', '700'], style: ['normal', 'italic'],
})
const nunito = Nunito({
  subsets: ['latin'], variable: '--font-nunito', display: 'swap',
})

export const metadata: Metadata = {
  title: 'Little Mermaid Emporium | Bakery & Café in Bangkok',
  description: 'Ocean-inspired artisan pastries, freshly baked breads, and specialty coffees — Little Mermaid Emporium brings a wave of sweetness to Bangkok.',
  keywords: 'bakery Bangkok, café Bangkok, pastries Thailand, little mermaid emporium, artisan bread, specialty coffee',
  openGraph: {
    title: 'Little Mermaid Emporium | Bakery & Café in Bangkok',
    description: 'Ocean-inspired artisan pastries & specialty coffee in Bangkok.',
    type: 'website', locale: 'en_TH',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${nunito.variable} scroll-smooth`}>
      <body className="bg-lme-cream text-lme-text font-sans antialiased">{children}</body>
    </html>
  )
}
