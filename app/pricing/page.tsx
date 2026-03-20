// app/pricing/page.tsx
import PricingContent from '@/components/sections/PricingContent'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Transparent pricing for web, mobile, AI, and design projects. Fixed prices, no hidden costs, no surprises.',
}

export default function PricingPage() {
  return <PricingContent />
}
