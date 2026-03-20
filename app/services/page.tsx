// app/services/page.tsx
import ServicesPage from '@/components/sections/ServicesPage'
import Footer from '@/components/layout/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Full-service digital studio offering web, mobile, AI, design, and infrastructure.',
}

export default function Services() {
  return (
    <>
      <ServicesPage />
      <Footer />
    </>
  )
}
