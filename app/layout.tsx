// app/layout.tsx
import type { Metadata } from 'next'
import { syne, dmSans, ibmPlexMono, manrope } from '@/lib/fonts'
import { SITE } from '@/constants'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import CustomCursor from '@/components/ui/CustomCursor'
import ScrollProgress from '@/components/ui/ScrollProgress'
import ScrollToTop from '@/components/ui/ScrollToTop'
import LenisProvider from '@/components/layout/LenisProvider'
import PageTransition from '@/components/layout/PageTransition'
import Chatbot from '@/components/ui/Chatbot'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
  keywords: ['digital studio','web development','mobile apps','AI automation','UI/UX design','Chennai'],
  openGraph: {
    type: 'website', locale: 'en_US', url: SITE.url,
    siteName: SITE.name, description: SITE.description,
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${ibmPlexMono.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body className="noise" style={{ position: 'relative' }}>
        <LenisProvider>
          <ScrollProgress />
          <CustomCursor />
          <Nav />
          <ScrollToTop />
          <main className="relative flex flex-col min-h-screen">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
          <Footer />
          <Chatbot />
        </LenisProvider>
      </body>
    </html>
  )
}