# TECH.md - Craft Filament Technologies

## Technologies Used

### Core Framework
- **Next.js 16.1.3** - React framework with App Router
- **React 19.2.3** - UI library
- **TypeScript 5** - Type-safe development

### Styling
- **Tailwind CSS v4** - Utility-first CSS framework
- **@tailwindcss/postcss** - PostCSS plugin for Tailwind v4
- **tw-animate-css** - Animation utilities

### UI Components
- **Shadcn UI** - Component library built on Radix UI
  - Style: new-york
  - CSS Variables: enabled
  - Base Color: neutral

### Animation
- **motion** (formerly Framer Motion) - Production-ready animation library
  - Version: 12.26.2

### Icons
- **Lucide React** - Beautiful icon library
  - Version: 0.562.0

### Forms & Validation
- **react-hook-form** - Performant form library
  - Version: 7.71.1
- **zod** - TypeScript-first schema validation
  - Version: 4.3.5

### Utilities
- **clsx** - Utility for constructing className strings
  - Version: 2.1.1
- **tailwind-merge** - Merge Tailwind classes intelligently
  - Version: 3.4.0
- **class-variance-authority** - Build component variants
  - Version: 0.7.1

### Development Tools
- **ESLint 9** - JavaScript linter
- **PostCSS** - CSS transformation tool

## Development Setup

### Package Manager
- **pnpm** - Fast, disk space efficient package manager

### Installation Commands

#### Install Dependencies
```bash
pnpm install
```

#### Run Development Server
```bash
pnpm dev
```

#### Build for Production
```bash
pnpm build
```

#### Start Production Server
```bash
pnpm start
```

#### Run Linter
```bash
pnpm lint
```

## Configuration Files

### components.json
Shadcn UI configuration:
- Style: new-york
- RSC (React Server Components): enabled
- TypeScript: enabled
- CSS Variables: enabled
- Base Color: neutral
- Icon Library: lucide
- Path aliases configured (@/*)

### postcss.config.mjs
PostCSS configuration with Tailwind v4:
```javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

### tsconfig.json
TypeScript configuration:
- Target: ES2017
- Module: ESNext (bundler resolution)
- Strict mode: enabled
- Path aliases: `@/*` maps to project root
- JSX: react-jsx

### next.config.ts
Next.js configuration (currently minimal, can be extended)

## Design System Configuration

### Colors (Custom)
The project uses a custom color palette that needs to be added to globals.css:
- **primary**: #0df2f2 (Cyan neon accent)
- **ecoGreen**: #10b981 (Sustainability green)
- **backgroundLight**: #f5f8f8
- **backgroundDark**: #0a0d0d (Deep dark background)
- **surfaceDark**: #162525 (Card/surface backgrounds)
- **borderDark**: #224949 (Dark borders)

### Fonts
Two font families are used:
- **Space Grotesk** - Display font (weights: 300, 400, 500, 600, 700)
- **JetBrains Mono** - Monospace font (weights: 400, 500, 700)

Fonts should be configured using `next/font/google` in `app/layout.tsx`.

### Border Radius
Custom border radius values:
- DEFAULT: 0.25rem
- lg: 0.5rem
- xl: 0.75rem
- full: 9999px

### Custom CSS Classes
The following custom CSS classes need to be added to `app/globals.css`:
- `.carbon-pattern` - Diagonal carbon fiber texture
- `.neon-glow` - Cyan glow effect
- `.radar-grid` - Radar chart grid pattern
- `.industrial-grid` - Dot grid pattern
- `.scanline` - Horizontal scan line effect

## Technical Constraints

### Build System
- Next.js App Router (not Pages Router)
- Server Components by default
- Client Components marked with `"use client"`
- No custom server configuration required

### Styling Rules
- Use Tailwind utility classes for all styling
- No custom CSS files except for global styles
- Use CSS variables for theming
- Dark mode support via `.dark` class

### Component Rules
- All components must be TypeScript
- Use Shadcn UI primitives when possible
- Build custom components for image-heavy sections
- Use semantic HTML elements
- All interactive elements must be keyboard accessible

### Data Rules
- Never hardcode data in JSX
- All content in `data/` directory
- Use TypeScript interfaces for type safety
- Use Zod schemas for validation
- Forms use react-hook-form with zodResolver

### Performance Rules
- Use `next/image` for all raster images
- Hero images must have `priority` prop
- All images must have explicit aspect ratios
- Use `sizes` prop for responsive images
- Lazy load below-fold images
- Use motion for animations (not CSS keyframes)

### Accessibility Rules
- All interactive elements keyboard accessible
- Focus indicators on all interactive elements
- Images must have descriptive alt text
- Use semantic HTML elements
- WCAG AA contrast ratios
- ARIA labels where needed

## Tool Usage Patterns

### Shadcn UI Component Installation
```bash
pnpm dlx shadcn@latest add [component-name]
```

Example:
```bash
pnpm dlx shadcn@latest add button card input label select textarea accordion skeleton
```

### Creating New Components
1. Create component file in appropriate directory
2. Import necessary Shadcn UI components
3. Use `cn()` utility for class merging
4. Export component
5. Re-export from index.ts if needed

### Creating Data Files
1. Create TypeScript file in `data/` directory
2. Define TypeScript interfaces
3. Export typed arrays
4. Use in components via imports

### Creating Form Schemas
1. Create Zod schema in `schemas/` directory
2. Define validation rules
3. Export schema
4. Use with react-hook-form's zodResolver

## Asset Management

### Images
- Hosted on Google Photos (lh3.googleusercontent.com)
- Some assets downloaded to `public/assets/`
- Use `next/image` component
- Provide explicit width/height or use `fill`
- Use `alt` text for accessibility
- Use `priority` for LCP optimization

### Fonts
- Loaded via Google Fonts
- Use `next/font/google` for optimization
- Configured in `app/layout.tsx`
- Applied via CSS variables

### Icons
- Lucide React icons
- Import from `lucide-react`
- Use as React components
- Size and color controlled via props

## Browser Support

### Target Browsers
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Last 2 versions
- ES2017+ features supported

### Polyfills
- Next.js handles most polyfills automatically
- No additional polyfills needed

## Environment Variables

### Required Variables (Future)
- `NEXT_PUBLIC_SITE_URL` - Site URL for metadata
- Database connection strings (when backend is added)
- API keys (when third-party services are integrated)

### Development
- No environment variables currently required
- Can run with default configuration

## Deployment

### Recommended Platforms
- **Vercel** - Recommended for Next.js projects
- **Netlify** - Alternative option
- **Railway** - For full-stack deployment

### Build Process
```bash
pnpm build
```

This creates an optimized `.next` directory ready for deployment.

### Static Export (Optional)
If needed for static hosting:
```bash
pnpm build
```

Configure in `next.config.ts`:
```typescript
const nextConfig: NextConfig = {
  output: 'export',
};
```
