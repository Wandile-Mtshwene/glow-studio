import SEO from '@/components/layout/SEO'
import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import ServicesPreview from '@/components/sections/ServicesPreview'
import TeamPreview from '@/components/sections/TeamPreview'
import GalleryPreview from '@/components/sections/GalleryPreview'
import Testimonials from '@/components/sections/Testimonials'
import CTABanner from '@/components/sections/CTABanner'

export default function HomePage() {
  return (
    <>
      <SEO
        title="Premium Hair & Beauty Salon in Bryanston"
        description="Glow Studio is a premium hair and beauty salon in Bryanston, Sandton — offering hair, nails, skincare, lashes & brows, and spa treatments. Book online or via WhatsApp."
        path="/"
      />
      <Hero />
      <TrustBar />
      <WhyChooseUs />
      <ServicesPreview />
      <TeamPreview />
      <GalleryPreview />
      <Testimonials />
      <CTABanner />
    </>
  )
}
