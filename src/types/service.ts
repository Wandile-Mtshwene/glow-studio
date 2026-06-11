export type ServiceCategory =
  | 'Hair'
  | 'Nails'
  | 'Skincare'
  | 'Lashes & Brows'
  | 'Massage & Spa'

export interface Service {
  id: string
  category: ServiceCategory
  name: string
  description: string
  duration: string
  price: number
  popular?: boolean
}
