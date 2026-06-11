import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import Container from '@/components/ui/Container'
import { buttonVariants } from '@/components/ui/Button'
import StarRating from '@/components/ui/StarRating'
import { business } from '@/data/business'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?q=80&w=1200&auto=format&fit=crop'

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-48 lg:pb-28">
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-rose-300/30 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />

      <Container className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-300/60 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-rose-500 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5" /> Bryanston, Sandton
          </span>

          <h1 className="text-balance text-5xl leading-[1.1] sm:text-6xl md:text-7xl">
            {business.tagline}
          </h1>

          <p className="mt-6 max-w-xl text-balance text-lg text-plum-600">
            {business.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/booking" className={buttonVariants({ size: 'lg' })}>
              Book Appointment <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/services" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
              View Services
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <StarRating rating={business.stats.averageRating} />
            <p className="text-sm text-plum-600">
              <span className="font-semibold text-plum-900">{business.stats.averageRating}</span>{' '}
              from {business.stats.totalReviews}+ reviews
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="relative"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-plum-900/15">
            <img
              src={HERO_IMAGE}
              alt="Client relaxing during a treatment at Glow Studio"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="pointer-events-none absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-full bg-gold-400/30 blur-2xl" />
        </motion.div>
      </Container>
    </section>
  )
}
