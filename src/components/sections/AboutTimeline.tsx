import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { business } from '@/data/business'

const currentYear = business.founded + business.stats.yearsInBusiness

const milestones = [
  {
    year: `${business.founded}`,
    title: 'Glow Studio Opens In Bryanston',
    description:
      'Lerato Mokoena opens Glow Studio with a single chair, focused on colour and balayage for a small but loyal clientele.',
  },
  {
    year: `${business.founded + 2}`,
    title: 'Nails & Skincare Join The Studio',
    description:
      'The studio welcomes a nail technician and an esthetician, expanding into manicures, pedicures, and facials.',
  },
  {
    year: `${business.founded + 5}`,
    title: 'The Lash & Brow Bar Launches',
    description:
      'A dedicated lash and brow specialist joins the team, rounding out the full Glow Studio beauty menu.',
  },
  {
    year: `${business.founded + 7}`,
    title: 'A Premium Studio Refresh',
    description:
      'The space gets a full redesign, with soft, calming interiors built for relaxation from the moment you walk in.',
  },
  {
    year: `${currentYear}`,
    title: `${business.stats.yearsInBusiness} Years Of Glow`,
    description: `${business.stats.yearsInBusiness} years strong, over ${(
      business.stats.happyClients / 1000
    ).toLocaleString('en-ZA', { maximumFractionDigits: 1 })}k happy clients, and a ${business.stats.averageRating}-star reputation across ${business.stats.totalReviews} reviews.`,
  },
]

export default function AboutTimeline() {
  return (
    <section className="bg-cream-100 py-24">
      <Container>
        <SectionHeading
          eyebrow="Our Journey"
          title="Milestones Along The Way"
          description="From a single chair to a studio our clients are proud to call their own."
        />

        <div className="relative mt-16 max-w-3xl mx-auto">
          <div
            className="absolute left-4 top-2 bottom-2 w-px bg-rose-300/60 sm:left-1/2 sm:-translate-x-1/2"
            aria-hidden="true"
          />

          <ol className="space-y-12">
            {milestones.map((milestone, i) => {
              const alignRight = i % 2 === 1
              return (
                <motion.li
                  key={milestone.year}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                  className="relative pl-12 sm:pl-0"
                >
                  <span
                    className="absolute left-4 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-rose-400 bg-cream-100 sm:left-1/2"
                    aria-hidden="true"
                  />

                  <div
                    className={`sm:flex ${
                      alignRight ? 'sm:justify-start' : 'sm:justify-end'
                    }`}
                  >
                    <div
                      className={`rounded-2xl border border-cream-200 bg-white p-6 shadow-sm sm:w-[calc(50%-2rem)] ${
                        alignRight ? 'sm:ml-8' : 'sm:mr-8'
                      }`}
                    >
                      <span className="font-display text-3xl text-gold-500">
                        {milestone.year}
                      </span>
                      <h3 className="mt-1 text-lg">{milestone.title}</h3>
                      <p className="mt-2 text-sm text-plum-600">{milestone.description}</p>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </Container>
    </section>
  )
}
