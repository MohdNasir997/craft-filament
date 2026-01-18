export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  priceRange: string;
  rating: number;
  reviews: number;
  images: string[];
  spoolWeights: SpoolWeight[];
}

export interface SpoolWeight {
  weight: string;
  price: number;
}

export const products: Product[] = [
  {
    id: 'pla',
    slug: 'pla',
    name: 'PLA',
    description: 'Bio-sourced, high-stiffness polymer with ultra-low warping properties. Perfect for detailed prints and beginners.',
    price: 35,
    priceRange: '$35.00 — $75.00',
    rating: 4.9,
    reviews: 245,
    images: [
      '/assets/pla_filament.png',
      '/assets/filament_collection.jpg'
    ],
    spoolWeights: [
      { weight: '1.0 KG', price: 35 },
      { weight: '2.5 KG', price: 75 }
    ]
  },
  {
    id: 'cf-pla',
    slug: 'carbon-fiber-pla',
    name: 'Carbon Fiber PLA',
    description: 'PLA reinforced with chopped carbon fiber for enhanced stiffness and matte finish. Ideal for functional parts.',
    price: 55,
    priceRange: '$55.00 — $115.00',
    rating: 4.7,
    reviews: 89,
    images: [
      '/assets/cf_pla.png',
      '/assets/filament_collection.jpg'
    ],
    spoolWeights: [
      { weight: '1.0 KG', price: 55 },
      { weight: '2.5 KG', price: 115 }
    ]
  },
  {
    id: 'petg',
    slug: 'petg',
    name: 'PETG',
    description: 'Mechanical durability combined with excellent chemical resistance. Great for functional parts and outdoor use.',
    price: 40,
    priceRange: '$40.00 — $85.00',
    rating: 4.8,
    reviews: 156,
    images: [
      '/assets/petg_filament.png',
      '/assets/filament_collection.jpg'
    ],
    spoolWeights: [
      { weight: '1.0 KG', price: 40 },
      { weight: '2.5 KG', price: 85 }
    ]
  },
  {
    id: 'cf-asa',
    slug: 'carbon-fiber-asa',
    name: 'Carbon Fiber ASA',
    description: 'ASA with carbon fiber reinforcement for superior UV resistance and weatherability. Perfect for outdoor applications.',
    price: 60,
    priceRange: '$60.00 — $125.00',
    rating: 4.6,
    reviews: 67,
    images: [
      '/assets/cf_asa.png',
      '/assets/filament_collection.jpg'
    ],
    spoolWeights: [
      { weight: '1.0 KG', price: 60 },
      { weight: '2.5 KG', price: 125 }
    ]
  },
  {
    id: 'cf-petg',
    slug: 'carbon-fiber-petg',
    name: 'Carbon Fiber PETG',
    description: 'A high-performance filament reinforced with 20% chopped carbon fiber. Engineered for maximum rigidity, high heat resistance, and exceptional dimensional stability.',
    price: 45,
    priceRange: '$45.00 — $95.00',
    rating: 4.8,
    reviews: 128,
    images: [
      '/assets/cf_petg.png',
      '/assets/petg_filament.png',
      '/assets/drone_frame.png',
      '/assets/all_cf_filaments.png'
    ],
    spoolWeights: [
      { weight: '1.0 KG', price: 45 },
      { weight: '2.5 KG', price: 95 }
    ]
  }
];
