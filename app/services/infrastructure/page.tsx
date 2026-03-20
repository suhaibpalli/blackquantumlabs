// app/services/infrastructure/page.tsx
import ServiceDetail from '@/components/sections/ServiceDetail'
import Footer from '@/components/layout/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Infrastructure',
  description: 'DevOps, cloud setup, performance optimization, and ongoing maintenance for your digital products.',
}

const SERVICES = [
  { name: 'Cloud Setup', description: 'AWS, GCP, or Vercel infrastructure configured for your product\'s scale and security needs.', deliverables: ['Architecture', 'Setup', 'CI/CD', 'Monitoring'], from: '$399' },
  { name: 'Performance Audit', description: 'Diagnose and fix Core Web Vitals, render bottlenecks, and loading performance issues.', deliverables: ['Audit report', 'Fixes applied', 'Before/after metrics'], from: '$299', popular: true },
  { name: 'Monthly Retainer', description: 'Ongoing maintenance, updates, monitoring, and priority support. No lock-in, month-to-month.', deliverables: ['Bug fixes', 'Updates', 'Monitoring', 'Monthly reports'], from: '$199/mo' },
  { name: 'DevOps Consulting', description: 'CI/CD pipelines, Docker, infrastructure-as-code, and deployment strategy for your team.', deliverables: ['Strategy doc', 'Implementation', 'Documentation', 'Handoff'], from: '$499' },
  { name: 'Security Audit', description: 'OWASP-based security review with findings, severity ratings, and remediation guidance.', deliverables: ['Full audit', 'Report', 'Remediation plan'], from: '$599' },
]

const FAQS = [
  { q: 'What cloud providers do you work with?', a: 'We work with AWS, Google Cloud, Vercel, Fly.io, and DigitalOcean. Vercel and Fly.io for most web products, AWS or GCP for enterprise or data-heavy workloads.' },
  { q: 'What does the performance audit cover?', a: 'We measure Core Web Vitals (LCP, FID, CLS), audit render performance, analyse bundle size, check image optimization, and provide a prioritized fix list with before/after numbers.' },
  { q: 'How does the maintenance retainer work?', a: 'You pay monthly and get a set number of hours for updates, fixes, and monitoring. We provide a Slack channel for async requests and aim for same-day response. You can cancel any month.' },
]

const OTHER_CLUSTERS = [
  { label: 'Product', href: '/services/product' },
  { label: 'Design', href: '/services/design' },
  { label: 'Intelligence', href: '/services/intelligence' },
]

export default function InfrastructurePage() {
  return (
    <>
      <ServiceDetail
        clusterId="infrastructure"
        clusterLabel="Infrastructure"
        icon={<div />}
        headline="Ship fast. Stay stable."
        subheadline="The best code means nothing without solid infrastructure. We set up, optimize, and maintain the systems that keep your product running — so you can focus on building."
        services={SERVICES}
        faqs={FAQS}
        otherClusters={OTHER_CLUSTERS}
      />
      <Footer />
    </>
  )
}
