import SEO from '@/components/layout/SEO'
import PageHeader from '@/components/ui/PageHeader'
import AboutStory from '@/components/sections/AboutStory'
import AboutTimeline from '@/components/sections/AboutTimeline'
import AboutTeam from '@/components/sections/AboutTeam'
import AboutShopGallery from '@/components/sections/AboutShopGallery'
import { galleryImages } from '@/data/gallery'

const headerImage = galleryImages
  .find((image) => image.id === 'g11')
  ?.src.replace('w=1000', 'w=2000')

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="Meet the Glow Studio team and learn our story — a premium hair and beauty salon in Bryanston, Sandton."
        path="/about"
      />
      <PageHeader
        eyebrow="Our Story"
        title="A Decade Of Helping You Glow"
        description="From a single chair to a full team of specialists — this is the story, the people, and the philosophy behind Glow Studio."
        image={headerImage}
      />
      <AboutStory />
      <AboutTimeline />
      <AboutTeam />
      <AboutShopGallery />
    </>
  )
}
