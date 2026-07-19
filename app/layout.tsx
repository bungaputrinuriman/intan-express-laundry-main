import type { Metadata, Viewport } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import { siteConfig } from '@/config/site.config'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
weight: ['400', '500', '600', '700']})

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
  weight: ['500', '600', '700', '800'], 
})

export const metadata: Metadata = {
  title: siteConfig.businessName,
  description: siteConfig.tagline,
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${outfit.variable}`}
      style={
        {
          '--brand': siteConfig.primaryColor,
          '--accent': siteConfig.accentColor,
        } as React.CSSProperties
      }
    >
      <body>{children}</body>
    </html>
  )
}