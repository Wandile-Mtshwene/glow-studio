import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import { galleryImages } from '@/data/gallery'

const storyImage = galleryImages.find((image) => image.id === 'g1')

export default function AboutStory() {
  return (
    <section className="py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="aspect-[4/5] overflow-hidden rounded-2xl lg:order-2"
          >
            {storyImage && (
              <img
                src={storyImage.src}
                alt={storyImage.alt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:order-1"
          >
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
              From One Chair To A Full Studio
            </span>
            <h2 className="text-balance text-3xl sm:text-4xl md:text-5xl">
              Built In Bryanston, One Glow At A Time
            </h2>
            <div className="mt-6 space-y-4 text-plum-600">
              <p>
                Glow Studio opened in 2016 when Lerato Mokoena, after years
                honing her craft in colour artistry studios across
                Johannesburg and Cape Town, decided to open a space of her
                own, somewhere clients could feel as good as they looked.
                She started with a single chair in a small Bryanston studio,
                focused entirely on colour and balayage.
              </p>
              <p>
                Word spread quickly. Within a few years, the studio welcomed
                a nail technician, then an esthetician, and eventually a lash
                and brow specialist, each bringing their own specialty while
                sharing Lerato&apos;s commitment to quality, warmth, and
                detail. What started as one chair is now a full team of five.
              </p>
              <p>
                A decade on, Glow Studio remains an independently run,
                women-led space where every treatment is unhurried, every
                product is chosen with care, and every client leaves feeling
                renewed, inside and out.
              </p>
            </div>

            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
              className="mt-8 border-l-2 border-rose-400 pl-6"
            >
              <p className="font-display text-2xl text-balance sm:text-3xl">
                &ldquo;Beauty should feel like self-care, not a rush
                job.&rdquo;
              </p>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-rose-500">
                From The Glow Studio Promise
              </p>
            </motion.blockquote>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
