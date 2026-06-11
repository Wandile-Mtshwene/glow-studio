import { motion } from 'framer-motion'
import { Gem, Calendar, Award, Leaf } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'

const features = [
  {
    icon: Gem,
    title: 'Expert Stylists & Therapists',
    description:
      'Our team brings years of specialised training in colour, skincare, nails, and lashes.',
  },
  {
    icon: Calendar,
    title: 'Easy Online Booking',
    description:
      'Reserve your appointment in seconds and get your confirmation straight to WhatsApp.',
  },
  {
    icon: Award,
    title: '10 Years of Excellence',
    description:
      'Trusted by clients across Sandton since 2016 — built one glow at a time.',
  },
  {
    icon: Leaf,
    title: 'Calm, Premium Atmosphere',
    description:
      'Quality products and a serene space designed to help you relax and recharge.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Glow Studio"
          title="Where Beauty Meets Care"
          description="Every visit is about more than a treatment — it's about leaving feeling renewed."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="rounded-2xl border border-cream-200 bg-white p-8 shadow-sm"
            >
              <feature.icon className="h-8 w-8 text-rose-500" />
              <h3 className="mt-4 text-xl">{feature.title}</h3>
              <p className="mt-2 text-sm text-plum-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
