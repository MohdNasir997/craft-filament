# ARCHITECTURE.md - Craft Filament System Design

## System Architecture

### Framework & Routing
- **Framework:** Next.js 16.1.3 with App Router
- **Routing:** File-based routing in `app/` directory
- **Pattern:** Server Components by default, Client Components for interactivity

### Directory Structure
```
craft-filament/
├── app/                          # Next.js App Router
│   ├── layout.tsx                 # Root layout with fonts
│   ├── page.tsx                   # Landing page
│   ├── globals.css                 # Global styles and Tailwind config
│   ├── products/                  # Product pages
│   │   └── [slug]/page.tsx       # Dynamic product pages
│   ├── materials/                 # Materials documentation
│   └── support/                  # Support center
├── components/                    # React components
│   ├── layout/                   # Layout components
│   │   ├── navbar.tsx
│   │   └── footer.tsx
│   ├── sections/                 # Page sections
│   │   ├── hero.tsx
│   │   ├── materials.tsx
│   │   ├── tech-specs.tsx
│   │   ├── eco-feature.tsx
│   │   └── gallery.tsx
│   └── ui/                      # Shadcn UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── ...
├── lib/                         # Utility functions
│   └── utils.ts                 # cn() utility for class merging
├── data/                        # Data layer (to be created)
│   ├── materials.ts
│   ├── products.ts
│   ├── specs.ts
│   └── reviews.ts
├── schemas/                      # Zod validation schemas (to be created)
│   └── contact-form.ts
├── public/                       # Static assets
│   └── assets/                  # Images and media
└── template/                     # HTML reference files
    └── stitch_craft_filament_landing_page_hero/
```

## Component Architecture

### Atomic Design Pattern
Components follow atomic design principles:

**Atoms** (smallest, reusable)
- Button, Input, Label, Select, Textarea
- Icons (Lucide React)

**Molecules** (composed of atoms)
- Material card
- Spec table row
- FAQ accordion item
- Support form field

**Organisms** (complex sections)
- Hero section
- Material grid
- Tech specs table
- Community gallery
- Support form

### Component Relationships

```
Layout Layer:
├── Navbar (shared across pages)
└── Footer (shared across pages)

Page Layer:
├── Landing Page
│   ├── HeroSection
│   ├── MaterialGrid
│   ├── TechSpecs
│   ├── EcoFeature
│   ├── CommunityGallery
│   └── NewsletterForm
├── Product Page
│   ├── ProductGallery
│   ├── ProductDetails
│   ├── SpoolSelector
│   ├── SlicerConfig
│   └── FieldReports
└── Support Page
    ├── QuickHelpCards
    ├── SupportForm
    └── FAQAccordion
```

## Design Patterns

### 1. Data-Driven Components
- All content extracted to `data/` directory
- TypeScript interfaces for type safety
- Components map over data arrays
- No hardcoded content in JSX

### 2. Form Validation Pattern
```typescript
// Zod schema
const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

// React Hook Form integration
const form = useForm({
  resolver: zodResolver(contactFormSchema),
});
```

### 3. Animation Pattern (Motion)
```typescript
// Page transitions
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  {/* Content */}
</motion.div>

// Hover effects
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  {/* Interactive element */}
</motion.div>
```

### 4. Image Optimization Pattern
```typescript
<Image
  src="/assets/image.jpg"
  alt="Descriptive text"
  width={800}
  height={600}
  priority={isHero} // For LCP optimization
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  className="object-cover"
/>
```

## State Management

### Client State
- React useState for local component state
- React Hook Form for form state
- Zod for validation

### Server State (Future)
- React Query or SWR for API data fetching
- Next.js Server Components for initial data

## Styling Architecture

### Tailwind CSS v4
- Utility-first CSS framework
- Custom theme in `globals.css`
- CSS variables for dynamic theming
- Dark mode support via `.dark` class

### Custom CSS Classes
Migrated from HTML templates:
- `.carbon-pattern` - Diagonal carbon fiber texture
- `.neon-glow` - Cyan glow effect
- `.radar-grid` - Radar chart grid pattern
- `.industrial-grid` - Dot grid pattern
- `.scanline` - Horizontal scan line effect

### Shadcn UI Integration
- Component-based design system
- Pre-built accessible components
- Customizable via Tailwind classes
- Radix UI primitives under the hood

## Performance Optimization

### Core Web Vitals Strategy
- **LCP (Largest Contentful Paint):** Hero images with `priority` prop
- **CLS (Cumulative Layout Shift):** Explicit aspect ratios for all images
- **FID (First Input Delay):** Client components only when necessary

### Code Splitting
- Next.js automatic code splitting
- Dynamic imports for heavy components
- Route-based splitting

### Image Optimization
- `next/image` for all raster images
- WebP format preferred
- Responsive sizing with `sizes` prop
- Lazy loading for below-fold images

## Accessibility Strategy

### WCAG 2.1 Compliance
- Semantic HTML elements (`<section>`, `<article>`, `<nav>`)
- Keyboard navigation for all interactive elements
- Focus indicators (`ring-offset-background focus-visible:ring-2`)
- ARIA labels where needed
- Color contrast ratios (AA standard)

### Screen Reader Support
- Descriptive alt text for images
- Proper heading hierarchy
- Form labels associated with inputs
- Error announcements for form validation

## Critical Implementation Paths

### 1. Landing Page Flow
```
User visits → HeroSection loads → MaterialGrid renders → TechSpecs displays
→ EcoFeature animates in → CommunityGallery marquee → NewsletterForm
```

### 2. Product Page Flow
```
User clicks product → ProductGallery loads thumbnails → ProductDetails shows info
→ SpoolSelector updates price → SlicerConfig displays settings → FieldReports loads
```

### 3. Support Flow
```
User navigates to support → QuickHelpCards display → User selects help type
→ SupportForm renders → Form validates → Ticket submitted → Confirmation shown
```

## Type Safety

### TypeScript Interfaces
```typescript
// Data types
interface Material {
  id: string;
  name: string;
  description: string;
  properties: MaterialProperties;
}

interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  images: string[];
  specs: ProductSpecs;
}

// Component props
interface HeroSectionProps {
  materials: Material[];
}
```

### Zod Schemas
```typescript
// Form validation
const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

// Data validation
const materialSchema = z.object({
  id: z.string(),
  name: z.string(),
  tensileStrength: z.number(),
});
```

## Security Considerations

### Form Handling
- Server-side validation
- Sanitize user inputs
- CSRF protection (Next.js built-in)
- Rate limiting for API routes

### Content Security
- Trusted image sources (lh3.googleusercontent.com)
- No inline scripts
- Subresource Integrity (SRI) for external resources
