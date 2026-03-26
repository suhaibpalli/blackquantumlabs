// app/page.tsx
import Hero from '@/components/sections/Hero'
import SocialProofBar from '@/components/sections/SocialProofBar'
import StatsBar from '@/components/sections/StatsBar'
import TrustedBy from '@/components/sections/TrustedBy'
import ServicesOverview from '@/components/sections/ServicesOverview'
import Testimonials from '@/components/sections/Testimonials'
import ProcessNarrative from '@/components/sections/ProcessNarrative'
import WhyBQL from '@/components/sections/WhyBQL'
import CTABanner from '@/components/sections/CTABanner'

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProofBar />
      <StatsBar />
      <TrustedBy />
      <ServicesOverview />
      <Testimonials />
      <ProcessNarrative />
      <WhyBQL />
      <CTABanner />
    </>
  )
}
