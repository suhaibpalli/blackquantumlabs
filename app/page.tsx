// app/page.tsx
import Hero from '@/components/sections/Hero'
import SocialProofBar from '@/components/sections/SocialProofBar'
import ServicesOverview from '@/components/sections/ServicesOverview'
import Process from '@/components/sections/Process'
import WhyBQL from '@/components/sections/WhyBQL'
import Testimonials from '@/components/sections/Testimonials'
import CTABanner from '@/components/sections/CTABanner'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <SocialProofBar />
      <ServicesOverview />
      <Process />
      <WhyBQL />
      <Testimonials />
      <CTABanner />
      <Footer />
    </>
  )
}