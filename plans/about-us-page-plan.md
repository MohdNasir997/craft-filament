# About Us Page Implementation Plan

## Overview
Build the About Us page for Craft Filament website, migrating from HTML template to Next.js 16 with modern React patterns.

## Page Structure

### 1. Hero Section
**Component:** `AboutHero`
- Full-width hero with background image (`/assets/pla_filament.png`)
- Gradient overlay (hero-overlay)
- "Engineering Division" badge
- Headline: "Precision Engineering for the Maker Era"
- Description text
- Location data in bottom right corner

### 2. Mission Section
**Component:** `MissionSection`
- Two-column layout (4:8 ratio)
- Left: Mission statement with accent line
- Right: 3 feature cards (R&D First, Zero Tolerance, Community Led)

### 3. Laboratory Section
**Component:** `LaboratorySection`
- Section header with description
- 4 testing equipment image cards in grid (2x2 on mobile, 4x1 on desktop)
- Each card: image, label, icon, hover effects

### 4. Eco-Thread Section
**Component:** `EcoThreadSection`
- Two-column layout
- Left: Text description with bullet points
- Right: Stats card with circular progress and metrics

## Data Architecture

### Data Files to Create

#### `data/about.ts`
```typescript
export const missionData = {
  title: "Our Mission",
  description: "To provide makers, engineers, and industrial designers with materials that eliminate the guesswork from additive manufacturing. Every spool is a promise of dimensional perfection.",
  features: [
    {
      icon: "biotech",
      title: "R&D First",
      description: "15% of all revenue is reinvested into polymer science development."
    },
    {
      icon: "architecture",
      title: "Zero Tolerance",
      description: "Active laser monitoring ensures +/- 0.02mm diameter consistency."
    },
    {
      icon: "settings_suggest",
      title: "Community Led",
      description: "Formulas co-developed with input from over 5,000 power users."
    }
  ]
};

export const laboratoryData = {
  title: "The Laboratory",
  description: "Active testing environments for stress, heat, and fatigue cycles.",
  equipment: [
    {
      id: "tensile-unit-01",
      name: "Tensile Unit 01",
      icon: "fitness_center",
      image: "https://lh3.googleusercontent.com/..." // Use Google Photos URL
    },
    {
      id: "thermal-chamber",
      name: "Thermal Chamber",
      icon: "thermostat",
      image: "https://lh3.googleusercontent.com/..."
    },
    {
      id: "uv-aging-rack",
      name: "UV Aging Rack",
      icon: "wb_sunny",
      image: "https://lh3.googleusercontent.com/..."
    },
    {
      id: "rheology-lab",
      name: "Rheology Lab",
      icon: "science",
      image: "https://lh3.googleusercontent.com/..."
    }
  ]
};

export const ecoThreadData = {
  badge: "Environment Protocol",
  title: "Eco-Thread Initiative",
  description: "Sustainability isn't a buzzword; it's a constraint we solve for. Our Eco-Thread initiative focuses on a closed-loop spool return system and the development of high-performance recycled PLA from industrial waste.",
  benefits: [
    {
      icon: "recycling",
      text: "100% Recycled Cardboard Spools"
    },
    {
      icon: "eco",
      text: "Bio-polymer reinforcement for longevity"
    },
    {
      icon: "factory",
      text: "Zero-waste manufacturing process"
    }
  ],
  stats: {
    recyclable: "98%",
    co2Saved: "4.2kg",
    co2Label: "CO2 Saved/Spool",
    landfillWaste: "0.0%",
    wasteLabel: "Landfill Waste"
  }
};

export const heroData = {
  badge: "Engineering Division",
  title: "Precision Engineering for the Maker Era",
  description: "Redefining material science through industrial automation and iterative research. We don't just make filament; we engineer reliability.",
  location: "Manufacturing Plant Alpha-01 // 52.5200° N, 13.4050° E"
};
```

## Component Architecture

### Component Files to Create

#### 1. `components/sections/about-hero.tsx`
- Uses local image `/assets/pla_filament.png` with `next/image`
- Hero overlay gradient
- Motion animations for entrance
- Responsive layout

#### 2. `components/sections/mission-section.tsx`
- Two-column grid layout
- Feature cards with hover effects
- Lucide React icons (mapped from Material Symbols)
- Motion animations

#### 3. `components/sections/laboratory-section.tsx`
- Grid layout for equipment cards
- Image cards with hover zoom effect
- Custom card component (not Shadcn Card)
- Motion animations

#### 4. `components/sections/eco-thread-section.tsx`
- Two-column layout
- Stats card with circular progress indicator
- Bullet points with icons
- Motion animations

## Implementation Details

### Icon Mapping
Material Symbols Outlined → Lucide React:
- `biotech` → `Beaker` or `FlaskConical`
- `architecture` → `Building2` or `Wrench`
- `settings_suggest` → `Settings` or `Cpu`
- `fitness_center` → `Dumbbell` or `Activity`
- `thermostat` → `Thermometer` or `Zap`
- `wb_sunny` → `Sun`
- `science` → `Microscope` or `TestTube`
- `recycling` → `Recycle`
- `eco` → `Leaf`
- `factory` → `Factory` or `Building`

### Styling Approach
- Use Tailwind utility classes
- Custom CSS classes from `globals.css`:
  - `.industrial-grid` for background
  - `.hero-overlay` for gradient
- Dark mode only (`.dark` class)
- Motion for animations (no CSS keyframes)

### Image Optimization
- Hero image: `priority` prop for LCP
- Lab images: lazy loading
- Explicit aspect ratios to prevent CLS
- Use `sizes` prop for responsiveness

### Accessibility
- Semantic HTML (`<section>`, `<article>`)
- Alt text for all images
- Keyboard navigation for interactive elements
- Focus indicators
- ARIA labels where needed

## Page Assembly

### `app/about/page.tsx`
```typescript
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import AboutHero from "@/components/sections/about-hero";
import MissionSection from "@/components/sections/mission-section";
import LaboratorySection from "@/components/sections/laboratory-section";
import EcoThreadSection from "@/components/sections/eco-thread-section";

export default function AboutPage() {
  return (
    <div className="min-h-screen industrial-grid">
      <Navbar />
      <main>
        <AboutHero />
        <MissionSection />
        <LaboratorySection />
        <EcoThreadSection />
      </main>
      <Footer />
    </div>
  );
}
```

## Navbar Update

### Update `components/layout/navbar.tsx`
Add "About Us" link to navigation:
```tsx
<a
  className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors"
  href="/about"
>
  About Us
</a>
```

## Technical Requirements

### Shadcn UI Components Needed
- None required for this page (custom components preferred)

### Motion Animations
- Page entrance animations
- Hover effects on cards
- Scroll-triggered animations (optional)

### Responsive Design
- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Grid layouts adapt to screen size

## Definition of Done

The About Us page is complete when:
1. All sections are implemented and match HTML template design
2. Content is extracted to data files (no hardcoded data in JSX)
3. Hero image uses local `/assets/pla_filament.png`
4. All animations use motion library
5. Page is fully responsive
6. All images have alt text
7. Accessibility features are implemented
8. Navbar includes "About Us" link
9. Page passes linter checks
10. TypeScript types are properly defined

## Testing Checklist

- [ ] Hero image loads correctly with local asset
- [ ] All sections display properly on mobile, tablet, and desktop
- [ ] Hover effects work on feature cards and lab equipment
- [ ] Motion animations are smooth
- [ ] Navigation link to About Us works
- [ ] All icons display correctly
- [ ] Text contrast meets WCAG AA standards
- [ ] Keyboard navigation works
- [ ] No console errors
- [ ] Page loads performantly (LCP, CLS, FID)
