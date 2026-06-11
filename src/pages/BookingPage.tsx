import SEO from '@/components/layout/SEO'
import PageHeader from '@/components/ui/PageHeader'
import Container from '@/components/ui/Container'
import BookingForm from '@/components/forms/BookingForm'
import BookingWhatsAppCTA from '@/components/sections/BookingWhatsAppCTA'

export default function BookingPage() {
  return (
    <>
      <SEO
        title="Book an Appointment"
        description="Book your appointment at Glow Studio online or via WhatsApp for hair, nails, skincare, lashes & brows, and spa treatments in Bryanston, Sandton."
        path="/booking"
      />
      <PageHeader
        eyebrow="Booking"
        title="Reserve Your Spot"
        description="Choose your service, stylist, and time, and we'll confirm your appointment shortly after."
      />

      <section className="pb-16 sm:pb-20">
        <Container className="max-w-3xl">
          <BookingForm />
        </Container>
      </section>

      <BookingWhatsAppCTA />
    </>
  )
}
