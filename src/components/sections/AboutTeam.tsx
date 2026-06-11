import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import Badge from '@/components/ui/Badge'
import { InstagramIcon } from '@/components/ui/SocialIcons'
import { team } from '@/data/team'

export default function AboutTeam() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="The Team"
          title="Meet The Glow Studio Team"
          description="Five specialists, one shared mission — helping you look and feel your absolute best."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-sm"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl">{member.name}</h3>
                    <p className="text-sm text-rose-500">{member.role}</p>
                  </div>
                  <Badge>{member.experienceYears} Years Experience</Badge>
                </div>

                <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-plum-400">
                  {member.specialty}
                </p>

                <p className="mt-3 text-plum-600">{member.bio}</p>

                <div className="mt-5 flex items-center gap-2 text-sm text-plum-400">
                  <InstagramIcon className="h-4 w-4 text-rose-500" aria-hidden="true" />
                  <span>{member.instagram}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}
