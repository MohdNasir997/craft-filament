# BRIEF.md - Craft Filament Next.js Migration

## 1. Objective
Convert the provided **Google Stitch HTML Reference** designs into a production-ready **Next.js 16 application** using modern React patterns and the specified tech stack.

**Source of Truth:**
- **Design & Content:** HTML template files in `template/stitch_craft_filament_landing_page_hero/`
- **Tech Stack:** Defined in `AGENTS.md` (Next.js 16+, Tailwind CSS v4, Motion, Shadcn UI)

## 2. Project Scope

### Pages to Migrate
1. **Landing Page Hero** (`craft_filament_landing_page_hero/code.html`)
   - Hero section with animated 3D viewport
   - Material selector grid (PLA, PETG, ABS, CF-PA)
   - Technical specs table
   - Eco-Thread sustainability feature
   - Community print farm gallery with marquee
   - Newsletter signup form

2. **Product Page - Carbon Fiber PETG** (`carbon_fiber_petg_product_page/code.html`)
   - Product gallery with thumbnails
   - Product details and pricing
   - Spool weight selector
   - Slicer configuration cards
   - Engineering profile with radar chart
   - Community field reports section

3. **Materials & TDS Pages** (3 variants)
   - About/Engineering division page
   - Technical documentation repository
   - Material specifications and data sheets

4. **Support Center** (`craft_filament_support_center/code.html`)
   - Quick help cards
   - Support ticket form
   - FAQ accordion section

## 3. Design System

### Color Palette (from HTML templates)
```javascript
{
  primary: "#0df2f2",        // Cyan neon accent
  ecoGreen: "#10b981",       // Sustainability green
  backgroundLight: "#f5f8f8",
  backgroundDark: "#0a0d0d",  // Deep dark background
  surfaceDark: "#162525",     // Card/surface backgrounds
  borderDark: "#224949",     // Dark borders
}
```

### Typography
- **Display Font:** Space Grotesk (weights: 300, 400, 500, 600, 700)
- **Mono Font:** JetBrains Mono (weights: 400, 500, 700)
- **Icons:** Material Symbols Outlined (via Google Fonts)

### Border Radius
- DEFAULT: 0.25rem
- lg: 0.5rem
- xl: 0.75rem
- full: 9999px

### Custom CSS Classes (to migrate)
- `.carbon-pattern` - Diagonal carbon fiber texture
- `.neon-glow` - Cyan glow effect
- `.radar-grid` - Radar chart grid pattern
- `.industrial-grid` - Dot grid pattern
- `.scanline` - Horizontal scan line effect

## 4. Migration Strategy

### Step 1: Configuration Extraction
1. **Tailwind Config:** Extract colors, fonts, and border radius from HTML `<script id="tailwind-config">`
2. **Fonts:** Configure Space Grotesk and JetBrains Mono using `next/font/google`
3. **Global CSS:** Migrate custom CSS classes to `app/globals.css`

### Step 2: Component Architecture
Break monolithic HTML pages into modular components:

| HTML Section | Component Name | Destination |
| :--- | :--- | :--- |
| `<header>` | `Navbar` | `components/layout/navbar.tsx` |
| `<section>` (Hero) | `HeroSection` | `components/sections/hero.tsx` |
| `<section>` (Materials) | `MaterialGrid` | `components/sections/materials.tsx` |
| `<section>` (Specs) | `TechSpecs` | `components/sections/tech-specs.tsx` |
| `<section>` (Eco) | `EcoFeature` | `components/sections/eco-feature.tsx` |
| `<section>` (Gallery) | `CommunityGallery` | `components/sections/gallery.tsx` |
| `<footer>` | `Footer` | `components/layout/footer.tsx` |

### Step 3: Asset Handling
- Images are hosted on Google Photos (lh3.googleusercontent.com)
- Use these URLs directly in `next/image` or download to `public/assets/`
- Ensure `fill` or explicit `width/height` to prevent CLS

### Step 4: Animation Migration
- Replace CSS keyframes with `motion` (Framer Motion)
- Use `layoutId` for shared-element transitions
- Use `AnimatePresence` for unmounting elements
- Implement marquee using motion instead of CSS `@keyframes`

## 5. Data Architecture Requirements
- **Never hardcode data in JSX**
- Create typed data files in `src/data/`
- Use TypeScript interfaces for type safety
- Implement Zod schemas for form validation

## 6. Accessibility & Performance
- All interactive elements must be keyboard accessible
- Images must have `alt` text
- Use semantic HTML (`<section>`, `<article>`, `<nav>`, `<footer>`)
- Ensure WCAG AA contrast ratios
- Optimize Core Web Vitals (LCP, CLS, FID)
- Use `next/image` with proper `sizes` prop

## 7. Definition of Done
The final Next.js application should:
1. Look **exactly** like the provided HTML designs
2. Run on the modern stack defined in `AGENTS.md`
3. Have all content extracted to data files
4. Use motion for all animations
5. Be fully responsive and accessible
6. Pass all linter checks
7. Have type-safe components with TypeScript
