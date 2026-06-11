export type GalleryCategory = 'Hair' | 'Nails' | 'Skincare' | 'Salon'

export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: GalleryCategory
}
