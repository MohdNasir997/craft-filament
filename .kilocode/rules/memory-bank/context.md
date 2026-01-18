# CONTEXT.md - Craft Filament Project

## Current Work Focus

The project is in the **initial setup phase**. We have:
- A fresh Next.js 16 project with App Router
- Tailwind CSS v4 configured with PostCSS
- Shadcn UI components configured (components.json)
- Motion, react-hook-form, zod, and lucide-react installed
- HTML template reference files in `template/stitch_craft_filament_landing_page_hero/`
- Some assets already downloaded to `public/assets/`

## Recent Changes

- Project initialized with Next.js 16.1.3
- Dependencies installed: motion, class-variance-authority, clsx, tailwind-merge, zod, react-hook-form
- Tailwind CSS v4 configured with @tailwindcss/postcss
- Shadcn UI configured with "new-york" style and cssVariables: true
- TypeScript configured with path aliases (@/*)

## Next Steps

1. **Configure Design System**
   - Add custom colors to globals.css (primary, ecoGreen, backgroundDark, etc.)
   - Configure fonts (Space Grotesk, JetBrains Mono) using next/font/google
   - Add custom CSS classes (carbon-pattern, neon-glow, radar-grid, industrial-grid, scanline)

2. **Install Shadcn UI Components**
   - Button, Card, Input, Label, Select, Textarea
   - Accordion (for FAQ sections)
   - Skeleton (for loading states)

3. **Create Data Layer**
   - `src/data/materials.ts` - Material selector data
   - `src/data/products.ts` - Product catalog
   - `src/data/specs.ts` - Technical specifications
   - `src/data/reviews.ts` - Field reports and reviews

4. **Build Component Library**
   - Layout components: Navbar, Footer
   - Section components: Hero, MaterialGrid, TechSpecs, EcoFeature, CommunityGallery
   - UI components: Custom image cards, marquee, radar chart

5. **Migrate Pages**
   - Landing page (app/page.tsx)
   - Product page (app/products/[slug]/page.tsx)
   - Materials/TDS pages
   - Support center page

## Project State

**Status:** Early Development
**Last Updated:** 2026-01-18
**Current Branch:** main (assumed)

## Known Issues/Blockers

None identified at this time.

## Dependencies

All required dependencies are installed. The project is ready to begin implementation.
