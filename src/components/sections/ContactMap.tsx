import Container from '@/components/ui/Container'
import { business } from '@/data/business'

export default function ContactMap() {
  return (
    <section className="pb-24">
      <Container>
        <div className="overflow-hidden rounded-2xl border border-cream-200">
          <iframe
            src={business.mapsEmbedUrl}
            title="Glow Studio location map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-96 w-full"
            style={{ border: 0 }}
          />
        </div>
      </Container>
    </section>
  )
}
