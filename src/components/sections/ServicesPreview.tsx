import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Badge from '@/components/ui/Badge'
import { buttonVariants } from '@/components/ui/Button'
import { services } from '@/data/services'

const featured = services.filter((service) => service.popular)

export default function ServicesPreview() {
  return (
    <section className="bg-cream-100 py-24">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Our Most Loved Treatments"
          description="Transparent pricing, no surprises. Browse the full menu for everything we offer."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featured.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="flex flex-col rounded-2xl border border-cream-200 bg-white p-6 shadow-sm"
            >
              <Badge className="self-start">Popular</Badge>
              <h3 className="mt-4 text-lg">{service.name}</h3>
              <p className="mt-2 flex-1 text-sm text-plum-600">{service.description}</p>
              <div className="mt-6 flex items-center justify-between border-t border-cream-200 pt-4">
                <span className="flex items-center gap-1.5 text-xs text-plum-400">
                  <Clock className="h-3.5 w-3.5" /> {service.duration}
                </span>
                <span className="font-display text-2xl text-gold-500">R{service.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/services" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
            View Full Menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  )
}
