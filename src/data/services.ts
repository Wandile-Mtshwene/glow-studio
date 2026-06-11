import type { Service } from '@/types/service'

export const services: Service[] = [
  // Hair
  {
    id: 'wash-cut-blowdry',
    category: 'Hair',
    name: 'Wash, Cut & Blow-Dry',
    description: 'A refreshing wash, expert cut, and a polished blow-dry finish.',
    duration: '45 min',
    price: 350,
  },
  {
    id: 'balayage-gloss',
    category: 'Hair',
    name: 'Balayage & Gloss',
    description: 'Hand-painted balayage highlights finished with a glossing treatment for dimension and shine.',
    duration: '3 hrs',
    price: 1450,
    popular: true,
  },
  {
    id: 'full-colour-toner',
    category: 'Hair',
    name: 'Full Colour & Toner',
    description: 'All-over colour application with a custom toner for rich, even tone.',
    duration: '2 hrs',
    price: 950,
  },
  {
    id: 'keratin-smoothing',
    category: 'Hair',
    name: 'Keratin Smoothing Treatment',
    description: 'A frizz-taming smoothing treatment that leaves hair sleek, soft, and manageable for months.',
    duration: '2.5 hrs',
    price: 1800,
  },
  {
    id: 'bridal-updo',
    category: 'Hair',
    name: 'Bridal & Special Occasion Updo',
    description: 'Elegant, long-lasting styling for weddings, matrics, and special events.',
    duration: '1 hr',
    price: 650,
  },

  // Nails
  {
    id: 'classic-manicure',
    category: 'Nails',
    name: 'Classic Manicure',
    description: 'Nail shaping, cuticle care, and polish for clean, tidy hands.',
    duration: '30 min',
    price: 220,
  },
  {
    id: 'gel-manicure',
    category: 'Nails',
    name: 'Gel Manicure',
    description: 'Long-lasting, chip-free gel polish with a flawless glossy finish.',
    duration: '45 min',
    price: 350,
    popular: true,
  },
  {
    id: 'spa-pedicure',
    category: 'Nails',
    name: 'Spa Pedicure',
    description: 'A relaxing soak, exfoliation, and massage finished with polish of your choice.',
    duration: '50 min',
    price: 380,
  },
  {
    id: 'gel-extensions',
    category: 'Nails',
    name: 'Gel Extensions & Nail Art',
    description: 'Custom-length gel extensions with optional hand-painted nail art detailing.',
    duration: '75 min',
    price: 550,
  },

  // Skincare
  {
    id: 'signature-facial',
    category: 'Skincare',
    name: 'Signature Facial',
    description: 'A bespoke deep-cleanse, exfoliation, and hydration facial tailored to your skin type.',
    duration: '60 min',
    price: 650,
    popular: true,
  },
  {
    id: 'hydration-facial',
    category: 'Skincare',
    name: 'Deep Cleanse & Hydration Facial',
    description: 'A purifying treatment that draws out impurities and restores moisture balance.',
    duration: '50 min',
    price: 580,
  },
  {
    id: 'express-glow-facial',
    category: 'Skincare',
    name: 'Express Glow Facial',
    description: 'A quick refresh treatment for instant radiance — perfect before an event.',
    duration: '30 min',
    price: 380,
  },

  // Lashes & Brows
  {
    id: 'classic-lash-extensions',
    category: 'Lashes & Brows',
    name: 'Classic Lash Extensions',
    description: 'Natural-looking, single-strand lash extensions for fuller, longer lashes.',
    duration: '90 min',
    price: 750,
    popular: true,
  },
  {
    id: 'brow-lamination-tint',
    category: 'Lashes & Brows',
    name: 'Brow Lamination & Tint',
    description: 'Fuller, fluffier brows with a lamination set and custom tint.',
    duration: '45 min',
    price: 420,
  },
  {
    id: 'lash-lift-tint',
    category: 'Lashes & Brows',
    name: 'Lash Lift & Tint',
    description: 'A lifted, curled lash look with a tint to enhance your natural lashes.',
    duration: '50 min',
    price: 480,
  },

  // Massage & Spa
  {
    id: 'swedish-massage',
    category: 'Massage & Spa',
    name: 'Swedish Massage',
    description: 'A full-body massage using long, flowing strokes to ease tension and promote relaxation.',
    duration: '60 min',
    price: 650,
  },
  {
    id: 'hot-stone-massage',
    category: 'Massage & Spa',
    name: 'Hot Stone Massage',
    description: 'Heated basalt stones combined with massage to melt away deep muscle tension.',
    duration: '75 min',
    price: 850,
  },
  {
    id: 'express-back-neck-shoulder',
    category: 'Massage & Spa',
    name: 'Express Back, Neck & Shoulder Massage',
    description: 'A focused massage to release tightness in the areas that need it most.',
    duration: '30 min',
    price: 350,
  },
]

export const serviceCategories = [
  'Hair',
  'Nails',
  'Skincare',
  'Lashes & Brows',
  'Massage & Spa',
] as const
