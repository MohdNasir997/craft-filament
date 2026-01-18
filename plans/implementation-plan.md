# Craft Filament Website Implementation Plan

## Overview
This plan outlines the systematic migration of Google Stitch HTML templates to a production-ready Next.js 16 application.

**Reference Location:** `template/stitch_craft_filament_landing_page_hero/`
**Assets Location:** `public/assets/`

---

## Phase 1: Foundation & Configuration

### 1.1 Design System Setup
**File:** `app/globals.css`

**Tasks:**
- Add custom color variables to Tailwind theme:
  - `primary`: #0df2f2 (Cyan neon)
  - `ecoGreen`: #10b981 (Sustainability green)
  - `backgroundDark`: #0a0d0d
  - `surfaceDark`: #162525
  - `borderDark`: #224949

- Configure fonts using `next/font/google`:
  - Space Grotesk (weights: 300, 400, 500, 600, 700)
  - JetBrains Mono (weights: 400, 500, 700)

- Add custom CSS classes:
  ```css
  .carbon-pattern {
    background-color: #0a0d0d;
    background-image: linear-gradient(45deg, #111 25%, transparent 25%),
                      linear-gradient(-45deg, #111 25%, transparent 25%),
                      linear-gradient(45deg, transparent 75%, #111 75%),
                      linear-gradient(-45deg, transparent 75%, #111 75%);
    background-size: 4px 4px;
  }

  .neon-glow {
    box-shadow: 0 0 40px -10px rgba(13, 242, 242, 0.4);
  }

  .radar-grid {
    background-image: radial-gradient(circle, rgba(13, 242, 242, 0.1) 1px, transparent 1px);
    background-size: 20px 20px;
  }

  .industrial-grid {
    background-image: radial-gradient(circle at 1px 1px, rgba(13, 242, 242, 0.05) 1px, transparent 0);
    background-size: 32px 32px;
  }

  .scanline {
    width: 100%;
    height: 2px;
    background: rgba(13, 242, 242, 0.1);
  }
  ```

**File:** `app/layout.tsx`

**Tasks:**
- Import and configure fonts
- Update metadata (title, description)
- Apply fonts to body

### 1.2 Shadcn UI Installation

**Command:**
```bash
pnpm dlx shadcn@latest add button card input label select textarea accordion skeleton
```

**Components to install:**
- Button
- Card
- Input
- Label
- Select
- Textarea
- Accordion (for FAQ)
- Skeleton (for loading states)

---

## Phase 2: Data Layer

### 2.1 Create Data Files

**File:** `data/materials.ts`
```typescript
export interface Material {
  id: string;
  code: string;
  name: string;
  description: string;
  precision: string;
  color: string;
}

export const materials: Material[] = [
  {
    id: 'mt-01',
    code: 'MT-01',
    name: 'PLA',
    description: 'Bio-sourced, high-stiffness polymer with ultra-low warping properties.',
    precision: 'High Precision',
    color: 'primary'
  },
  {
    id: 'mt-02',
    code: 'MT-02',
    name: 'PETG',
    description: 'Mechanical durability combined with excellent chemical resistance.',
    precision: 'Durable',
    color: 'white/50'
  },
  {
    id: 'mt-03',
    code: 'MT-03',
    name: 'ABS',
    description: 'Thermal stability for automotive and industrial engineering parts.',
    precision: 'Heat Resistant',
    color: 'white/50'
  },
  {
    id: 'mt-04',
    code: 'MT-04',
    name: 'CF-PA',
    description: 'Micro-carbon fiber reinforced Nylon for maximum structural strength.',
    precision: 'Carbon Core',
    color: 'primary'
  }
];
```

**File:** `data/specs.ts`
```typescript
export interface Spec {
  material: string;
  nozzleTemp: string;
  bedTemp: string;
  tensileStrength: string;
}

export const specs: Spec[] = [
  {
    material: 'Pro-PLA (Matte)',
    nozzleTemp: '195°C - 215°C',
    bedTemp: '60°C',
    tensileStrength: '52 MPa'
  },
  {
    material: 'Industrial PETG',
    nozzleTemp: '230°C - 250°C',
    bedTemp: '80°C',
    tensileStrength: '48 MPa'
  },
  {
    material: 'Engineered ABS',
    nozzleTemp: '245°C - 265°C',
    bedTemp: '110°C',
    tensileStrength: '42 MPa'
  },
  {
    material: 'PA-12 Carbon',
    nozzleTemp: '270°C - 300°C',
    bedTemp: '100°C',
    tensileStrength: '78 MPa'
  }
];
```

**File:** `data/gallery.ts`
```typescript
export interface GalleryItem {
  id: string;
  image: string;
  username: string;
  alt: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'print-01',
    image: '/assets/print_farm_1.jpg',
    username: '@user_print_01',
    alt: '3D printed part from community member'
  },
  {
    id: 'print-02',
    image: '/assets/print_farm_2.jpg',
    username: '@industrial_lab',
    alt: 'Industrial 3D printed component'
  },
  {
    id: 'print-03',
    image: '/assets/print_farm_3.jpg',
    username: '@carbon_master',
    alt: 'Carbon fiber 3D print'
  },
  {
    id: 'print-04',
    image: '/assets/print_farm_4.jpg',
    username: '@additive_factory',
    alt: 'Additive manufacturing print'
  },
  {
    id: 'print-05',
    image: '/assets/print_farm_5.jpg',
    username: '@proto_labs',
    alt: 'Prototype 3D print'
  },
  {
    id: 'print-06',
    image: '/assets/print_farm_6.jpg',
    username: '@engineering_hub',
    alt: 'Engineering 3D print'
  }
];
```

**File:** `data/products.ts`
```typescript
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
```

### 2.2 Create Form Schemas

**File:** `schemas/contact-form.ts`
```typescript
import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  filament: z.string().min(1, 'Please select a filament type'),
  printer: z.string().min(1, 'Please enter your printer model'),
  issue: z.string().min(10, 'Issue description must be at least 10 characters')
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
```

---

## Phase 3: Component Development

### 3.1 Layout Components

**File:** `components/layout/navbar.tsx`
- Sticky header with blur backdrop
- Logo with SVG icon
- Navigation links (Materials, Tech Specs, Eco-Thread, Community)
- Shop button
- Mobile menu button
- Dark mode toggle (future)

**File:** `components/layout/footer.tsx`
- Logo and tagline
- Navigation links (Materials, TDS, Privacy)
- Social media links
- Copyright notice

### 3.2 Section Components

**File:** `components/sections/hero.tsx`
- Badge: "Every Micron Matters"
- Headline: "Precision Re-Engineered."
- Description text
- CTA button: "Shop Collection"
- 3D viewport with animated circle and image
- Use `motion` for entrance animations

**File:** `components/sections/materials.tsx`
- Section heading and description
- Grid of 4 material cards
- Each card: code, name, description, precision bar
- Hover effects with border color change
- Map over `materials` data

**File:** `components/sections/tech-specs.tsx`
- Terminal-style container with traffic lights
- Table with specs data
- Map over `specs` data
- Hover effects on rows
- Responsive table with horizontal scroll

**File:** `components/sections/eco-feature.tsx`
- Sustainability badge
- Headline: "Eco-Thread Zero-Waste Spools"
- Description
- Feature list (3 items)
- Image of recycled cardboard spools
- Use `ecoGreen` color

**File:** `components/sections/gallery.tsx`
- Section heading with "LIVE_STREAMING" indicator
- Marquee animation using `motion`
- Grid of 6 gallery images
- Each image: grayscale to color on hover
- Username overlay on hover
- Map over `galleryItems` data

**File:** `components/sections/newsletter.tsx`
- Headline: "Ready to Calibrate?"
- CTA button: "Get Your Sample Pack"
- Form with email input
- Submit button
- Use Shadcn Input and Button components

---

## Phase 4: Page Assembly

### 4.1 Landing Page

**File:** `app/page.tsx`
```typescript
import HeroSection from '@/components/sections/hero';
import MaterialGrid from '@/components/sections/materials';
import TechSpecs from '@/components/sections/tech-specs';
import EcoFeature from '@/components/sections/eco-feature';
import CommunityGallery from '@/components/sections/gallery';
import NewsletterForm from '@/components/sections/newsletter';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <MaterialGrid />
      <TechSpecs />
      <EcoFeature />
      <CommunityGallery />
      <NewsletterForm />
    </main>
  );
}
```

**Tasks:**
- Import all section components
- Assemble in correct order
- Add proper spacing between sections
- Ensure responsive layout

---

## Phase 5: Testing & Verification

### 5.1 Visual Verification
- Compare with HTML reference screenshots
- Check all sections match design
- Verify colors and typography
- Test responsive breakpoints

### 5.2 Functionality Testing
- Test all interactive elements
- Verify animations work smoothly
- Check keyboard navigation
- Test form validation
- Verify image optimization

### 5.3 Performance Testing
- Check Lighthouse scores
- Verify Core Web Vitals
- Test image loading
- Check bundle size

### 5.4 Accessibility Testing
- Screen reader testing
- Keyboard navigation
- Color contrast verification
- Focus indicators

---

## Phase 6: Additional Pages (Future)

### 6.1 Product Page
- Product gallery with thumbnails
- Product details and pricing
- Spool weight selector
- Slicer configuration cards
- Engineering profile with radar chart
- Community field reports

### 6.2 Support Center
- Quick help cards
- Support ticket form with validation
- FAQ accordion

### 6.3 Materials/TDS Pages
- About/Engineering division
- Technical documentation repository
- Material specifications

---

## Implementation Order

1. ✅ Initialize memory bank
2. ⏳ Configure design system (fonts, colors, custom CSS)
3. ⏳ Install Shadcn UI components
4. ⏳ Create data layer files
5. ⏳ Build layout components (Navbar, Footer)
6. ⏳ Build section components
7. ⏳ Assemble landing page
8. ⏳ Test and verify
9. ⏳ Build additional pages

---

## Key Technical Requirements

- **All data in `data/` directory** - No hardcoded content in JSX
- **Use `next/image`** for all images with explicit dimensions
- **Motion for animations** - No CSS keyframes
- **Semantic HTML** - Use `<section>`, `<article>`, `<nav>`, `<footer>`
- **Keyboard accessible** - All interactive elements reachable via Tab
- **WCAG AA contrast** - Especially in dark mode
- **TypeScript interfaces** - For all data structures
- **Zod schemas** - For form validation
- **Shadcn UI primitives** - Where applicable
- **Custom components** - For image-heavy sections (not default Card)

---

## Asset Mapping

### Landing Page Assets
- Hero 3D viewport: Use Google Photos URL or placeholder
- Print farm gallery: `/assets/print_farm_1.jpg` through `/assets/print_farm_6.jpg`
- Eco-Thread image: `/assets/eco_threads_image.png`

### Product Page Assets
- PLA main image: `/assets/pla_filament.png`
- CF-PLA main image: `/assets/cf_pla.png`
- PETG main image: `/assets/petg_filament.png`
- CF-ASA main image: `/assets/cf_asa.png`
- CF-PETG main image: `/assets/cf_petg.png`
- Gallery thumbnails: `/assets/petg_filament.png`, `/assets/drone_frame.png`, `/assets/all_cf_filaments.png`

### Materials Page Assets
- Filament collection: `/assets/filament_collection.jpg`
- Individual filaments: `/assets/pla_filament.png`, `/assets/petg_filament.png`, `/assets/asa_filament.png`, `/assets/cf_asa.png`, `/assets/cf_pla.png`
