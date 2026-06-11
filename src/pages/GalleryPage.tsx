import SEO from '@/components/layout/SEO'
import PageHeader from '@/components/ui/PageHeader'
import GalleryGrid from '@/components/sections/GalleryGrid'

export default function GalleryPage() {
  return (
    <>
      <SEO
        title="Gallery"
        description="Browse photos of Glow Studio's hair, nail, and skincare work, plus our salon space in Bryanston, Sandton."
        path="/gallery"
      />
      <PageHeader
        eyebrow="Gallery"
        title="Our Work & Studio"
        description="A look at our recent transformations, finished looks, and the calm, light-filled space where it all happens. Filter by category or click any photo for a closer look."
      />
      <GalleryGrid />
    </>
  )
}
