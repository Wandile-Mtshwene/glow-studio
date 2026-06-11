import { motion } from 'framer-motion'
import { MessageCircle, Droplet, Coffee, Heart, ShieldCheck, Sparkles } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'

const perks = [
  {
    icon: MessageCircle,
    title: 'Personalised Consultation',
    description: 'Every visit starts with a chat about your goals, hair type, and skin concerns.',
  },
  {
    icon: Droplet,
    title: 'Premium Product Lines',
    description: 'We use professional-grade colour, skincare, and styling products throughout.',
  },
  {
    icon: Coffee,
    title: 'Relaxing Refreshments',
    description: 'Settle in with herbal tea, coffee, or sparkling water while you wait.',
  },
  {
    icon: Heart,
    title: 'Aftercare & Styling Tips',
    description: 'Leave with simple, expert advice for maintaining your look at home.',
  },
  {
    icon: ShieldCheck,
    title: 'Sanitised Tools & Stations',
    description: 'Every tool and workstation is thoroughly sanitised between every client.',
  },
  {
    icon: Sparkles,
    title: 'Complimentary Touch-Ups',
    description: 'Not quite right? We’ll happily make small adjustments before you leave.',
  },
]

export default function ServicesIncluded() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Every Visit"
          title="What's Included"
          description="No hidden extras — every treatment comes with these touches as standard."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {perks.map((perk, i) => (
            <motion.div
              key={perk.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="rounded-2xl border border-cream-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-300/30">
                <perk.icon className="h-6 w-6 text-rose-500" />
              </div>
              <h3 className="mt-4 text-lg">{perk.title}</h3>
              <p className="mt-2 text-sm text-plum-600">{perk.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
