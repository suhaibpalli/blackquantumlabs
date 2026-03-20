// app/page.tsx
import Hero from '@/components/sections/Hero'
import SocialProofBar from '@/components/sections/SocialProofBar'
import StatsBar from '@/components/sections/StatsBar'
import TrustedBy from '@/components/sections/TrustedBy'
import ServicesOverview from '@/components/sections/ServicesOverview'
import Process from '@/components/sections/Process'
import ProcessNarrative from '@/components/sections/ProcessNarrative'
import WhyBQL from '@/components/sections/WhyBQL'
import CTABanner from '@/components/sections/CTABanner'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProofBar />
      <StatsBar />
      <TrustedBy />
      <ServicesOverview />
      <Process />
      <ProcessNarrative />
      <WhyBQL />
      <CTABanner />
      <Footer />
    </>
  )
}
