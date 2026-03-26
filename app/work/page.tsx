import WorkGridSection from '@/components/sections/WorkGridSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Projects built by Black Quantum Labs — web apps, mobile, AI, and design.',
}

export default function WorkPage() {
  return <WorkGridSection />
}
