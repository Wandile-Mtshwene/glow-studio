import SEO from '@/components/layout/SEO'
import PageHeader from '@/components/ui/PageHeader'
import Container from '@/components/ui/Container'
import ContactInfo from '@/components/sections/ContactInfo'
import ContactForm from '@/components/forms/ContactForm'
import ContactMap from '@/components/sections/ContactMap'

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Glow Studio in Bryanston, Sandton, for opening hours, location, and contact details."
        path="/contact"
      />
      <PageHeader
        eyebrow="Contact"
        title="Get In Touch"
        description="Questions, special requests, or just want to say hi? We'd love to hear from you, and we usually reply within the hour."
      />
      <section className="pb-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <ContactInfo />
            <ContactForm />
          </div>
        </Container>
      </section>
      <ContactMap />
    </>
  )
}
