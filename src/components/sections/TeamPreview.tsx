import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { buttonVariants } from '@/components/ui/Button'
import { team } from '@/data/team'

const preview = team.slice(0, 4)

export default function TeamPreview() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="The Team"
          title="Meet Our Stylists & Therapists"
          description="Skilled hands, warm hearts, and a genuine passion for making you feel your best."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {preview.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="group overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-sm"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg">{member.name}</h3>
                <p className="text-sm text-rose-500">{member.role}</p>
                <p className="mt-2 text-xs text-plum-400">{member.specialty}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/about" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
            Meet The Full Team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  )
}
