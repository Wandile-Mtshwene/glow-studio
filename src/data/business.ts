import type { BusinessInfo } from '@/types/business'

export const business: BusinessInfo = {
  name: 'Glow Studio Hair & Beauty Salon',
  shortName: 'Glow Studio',
  tagline: 'Reveal Your Natural Radiance',
  description:
    'Glow Studio is a premium hair and beauty salon in Bryanston, Sandton — offering expert hair styling, nail artistry, skincare, lashes & brows, and spa treatments in a calm, elegant space. Book online or via WhatsApp.',
  founded: 2016,
  phone: '+27 71 234 8800',
  phoneClean: '+27712348800',
  whatsapp: '27712348800',
  email: 'hello@glowstudiosalon.co.za',
  address: {
    street: '14 Bryanston Drive',
    suburb: 'Bryanston',
    city: 'Sandton',
    province: 'Gauteng',
    postalCode: '2191',
    country: 'South Africa',
  },
  hours: [
    { day: 'Monday', hours: 'Closed' },
    { day: 'Tuesday', hours: '09:00 - 18:00' },
    { day: 'Wednesday', hours: '09:00 - 18:00' },
    { day: 'Thursday', hours: '09:00 - 19:00' },
    { day: 'Friday', hours: '09:00 - 19:00' },
    { day: 'Saturday', hours: '08:00 - 17:00' },
    { day: 'Sunday', hours: '09:00 - 14:00' },
  ],
  social: {
    instagram: 'https://instagram.com/glowstudiosalon',
    facebook: 'https://facebook.com/glowstudiosalon',
    tiktok: 'https://tiktok.com/@glowstudiosalon',
  },
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Bryanston,Sandton,Gauteng,South+Africa&z=14&output=embed',
  stats: {
    yearsInBusiness: 10,
    happyClients: 8400,
    averageRating: 4.9,
    totalReviews: 512,
  },
}
