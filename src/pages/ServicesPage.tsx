import SEO from '@/components/layout/SEO'
import PageHeader from '@/components/ui/PageHeader'
import ServicesPricing from '@/components/sections/ServicesPricing'
import ServicesIncluded from '@/components/sections/ServicesIncluded'
import ServicesFAQ from '@/components/sections/ServicesFAQ'
import CTABanner from '@/components/sections/CTABanner'

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Services & Pricing"
        description="Explore Glow Studio's full menu of hair, nail, skincare, lash & brow, and spa services with transparent pricing in Bryanston, Sandton."
        path="/services"
      />
      <PageHeader
        eyebrow="Services & Pricing"
        title="Our Treatment Menu"
        description="Premium hair, beauty, and spa services tailored to you — every price is upfront, with no surprises at checkout."
        image="https://images.unsplash.com/photo-1470259078422-826894b933aa?q=80&w=2000&auto=format&fit=crop"
      />
      <ServicesPricing />
      <ServicesIncluded />
      <ServicesFAQ />
      <CTABanner />
    </>
  )
}
