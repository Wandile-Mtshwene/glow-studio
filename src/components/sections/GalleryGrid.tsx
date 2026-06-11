import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import Container from '@/components/ui/Container'
import { galleryImages } from '@/data/gallery'
import type { GalleryCategory } from '@/types/gallery'
import GalleryLightbox from '@/components/sections/GalleryLightbox'

const categories: Array<'All' | GalleryCategory> = ['All', 'Hair', 'Nails', 'Skincare', 'Salon']

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filteredImages =
    activeCategory === 'All'
      ? galleryImages
      : galleryImages.filter((image) => image.category === activeCategory)

  return (
    <section className="bg-cream-50 pb-24">
      <Container>
        <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
          {categories.map((category) => {
            const isActive = category === activeCategory
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(category)
                  setLightboxIndex(null)
                }}
                className={cn(
                  'rounded-full px-5 py-2 text-sm font-medium tracking-wide transition-colors',
                  isActive
                    ? 'bg-rose-500 text-cream-50 shadow-lg shadow-rose-500/25'
                    : 'border border-plum-900/15 text-plum-600 hover:bg-cream-100 hover:text-plum-900',
                )}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div className="columns-2 gap-4 md:columns-3">
          {filteredImages.map((image, i) => (
            <motion.button
              key={image.id}
              type="button"
              onClick={() => setLightboxIndex(i)}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1, ease: 'easeOut' }}
              className="mb-4 block w-full break-inside-avoid"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full cursor-zoom-in rounded-2xl object-cover"
              />
            </motion.button>
          ))}
        </div>
      </Container>

      {lightboxIndex !== null && (
        <GalleryLightbox
          images={filteredImages}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(newIndex) => setLightboxIndex(newIndex)}
        />
      )}
    </section>
  )
}
