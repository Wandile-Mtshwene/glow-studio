import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import SectionHeading from '@/components/ui/SectionHeading'
import { galleryImages } from '@/data/gallery'

const studioImages = galleryImages.filter((image) => image.category === 'Salon')

export default function AboutShopGallery() {
  return (
    <section className="bg-cream-100 py-24">
      <Container>
        <SectionHeading
          eyebrow="The Studio"
          title="A Space Designed To Slow You Down"
          description="Soft textures, warm light, and a calm atmosphere — the studio is part of the experience."
        />
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {studioImages.map((image, i) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
