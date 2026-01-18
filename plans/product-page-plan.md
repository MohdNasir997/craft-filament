# Product Page Implementation Plan

## Overview
Create a dynamic product page for Carbon Fiber PETG (and other products) using Next.js App Router with dynamic routing. The page will match the HTML template design while following the project's architecture and data-driven approach.

## Page Structure

Based on the HTML template analysis, the product page will have the following sections:

### 1. Breadcrumb Navigation
- Home > Filaments > [Product Name]
- Uses Next Link for navigation

### 2. Product Gallery (Main Image + Thumbnails)
- Large main image with aspect ratio
- 4 thumbnail images in a grid
- Clickable thumbnails to change main image
- Use `next/image` with proper sizing

### 3. Product Details Section
- Badge (e.g., "Engineering Grade")
- Product name (H1)
- Product description
- Price range display
- Star rating with review count
- Spool weight selector (1.0 KG, 2.5 KG)
- Add to Cart button
- Save to Wishlist button
- Compliance badges (ROHS, Tolerance)

### 4. Slicer Configuration Cards
- 3 cards in a grid:
  - Nozzle Temperature (240-260°C)
  - Bed Temperature (70-80°C)
  - Print Speed (40-60 mm/s)
- Icons for each parameter
- Neon glow effect on cards

### 5. Engineering Profile Section
- Text description
- Progress bars for:
  - Tensile Strength (85 MPa)
  - Heat Deflection (80°C)
  - Stiffness/Young's Modulus (6.2 GPa)
- Radar chart visualization with labels

### 6. Community Field Reports
- Aggregate score display (4.8)
- Star rating visualization
- Upload button
- Visual documentation (image carousel with hover effects)
- Field report cards with:
  - User name
  - Rating
  - Review text
  - Date
  - Verified badge

## Data Files to Create

### 1. `data/reviews.ts`
```typescript
export interface FieldReport {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  review: string;
  date: string;
  verified: boolean;
  material: string;
}

export interface VisualDoc {
  id: string;
  reportId: string;
  image: string;
}
```

### 2. `data/engineering-specs.ts`
```typescript
export interface EngineeringSpec {
  property: string;
  value: string;
  percentage: number;
}

export interface RadarPoint {
  axis: string;
  value: number;
  label: string;
}
```

### 3. `data/slicer-configs.ts`
```typescript
export interface SlicerConfig {
  materialSlug: string;
  nozzleTemp: string;
  bedTemp: string;
  printSpeed: string;
  paramCode: string;
}
```

## Components to Create

### 1. `components/products/product-gallery.tsx`
- Main image display
- Thumbnail grid
- Image selection state
- Uses `next/image` with proper aspect ratios

### 2. `components/products/product-details.tsx`
- Product info display
- Price and rating
- Spool weight selector with state
- Add to cart/wishlist buttons
- Compliance badges

### 3. `components/products/spool-selector.tsx`
- Weight selection buttons
- Visual feedback for selected weight
- Price updates based on selection

### 4. `components/products/slicer-config.tsx`
- Configuration cards grid
- Icons for each parameter
- Neon glow styling

### 5. `components/products/engineering-profile.tsx`
- Description text
- Progress bars with animations
- Radar chart SVG visualization

### 6. `components/products/field-reports.tsx`
- Aggregate score display
- Upload button
- Visual documentation carousel
- Field report cards

### 7. `components/products/visual-doc-carousel.tsx`
- Horizontal scrollable image gallery
- Grayscale to color on hover
- Report ID overlay

## Page Route

### `app/products/[slug]/page.tsx`
- Dynamic route for all products
- Fetch product data from `data/products.ts`
- Fetch related data (specs, reviews, configs)
- Render all components
- Handle 404 for invalid slugs

## Navigation Requirements

### Next Link Implementation
- Breadcrumb navigation links
- "Specs" button in material cards should link to product pages
- "Order" button in material cards should link to product pages
- All internal navigation uses Next Link

### Material Card Links
Update `components/sections/materials/material-card.tsx`:
- Specs button → `/products/${material.slug}`
- Order button → `/products/${material.slug}`

## Styling Requirements

### Custom CSS Classes (already in globals.css)
- `.neon-glow` - Cyan glow effect
- `.radar-grid` - Radar chart grid pattern
- `.hide-scrollbar` - Hide scrollbar for carousel

### Tailwind Classes
- Use existing design system colors (primary, background-dark, etc.)
- Maintain consistent border radius (0.25rem, 0.5rem, 0.75rem)
- Use mono font for technical data

## Animation Requirements

### Motion Library Usage
- Fade-in animations for sections
- Hover effects on buttons and cards
- Image transition on thumbnail click
- Progress bar animations on scroll
- Hover effects on field report cards

## Accessibility Requirements

### Keyboard Navigation
- All buttons and links keyboard accessible
- Focus indicators on interactive elements
- Tab order logical

### Screen Reader Support
- Descriptive alt text for all images
- ARIA labels where needed
- Proper heading hierarchy

## Performance Requirements

### Image Optimization
- Use `next/image` for all images
- Priority prop for main product image
- Lazy loading for below-fold images
- Proper sizes prop for responsive images

### Code Splitting
- Dynamic imports for heavy components
- Route-based splitting (automatic with Next.js)

## Implementation Steps

1. **Create Data Files**
   - `data/reviews.ts` - Field reports data
   - `data/engineering-specs.ts` - Engineering specs
   - `data/slicer-configs.ts` - Slicer configurations

2. **Create Components**
   - Product gallery component
   - Product details component
   - Spool selector component
   - Slicer config component
   - Engineering profile component
   - Field reports component
   - Visual doc carousel component

3. **Create Page Route**
   - `app/products/[slug]/page.tsx`
   - Handle dynamic routing
   - Fetch and pass data to components

4. **Update Material Cards**
   - Add Next Link to Specs button
   - Add Next Link to Order button

5. **Test and Verify**
   - Check responsive design
   - Verify navigation works
   - Test animations
   - Validate accessibility

## Data Content

### Carbon Fiber PETG Specifics

#### Images (from HTML template)
1. Main: `https://lh3.googleusercontent.com/aida-public/AB6AXuCJldP_lEX1cOPx9PJO71j5vIFFezjFvZcL13LyxsnVuQb9e4eYpg_rXod6-eLR80CCyhujBhhITpiPaQ7GlVOFELgED_SD1VmeUai9Q5spzVWfBlUS0jmB9rUbenp-X5yB26LgdRlvzm0Hg_x2tiXErSEkMqN0b_rusoUiHnlVGxHGge0idtklj_i0EyyRNZMZMJIf4Cn0Cucwo-8e-ckNN5bCQLowCFme-xthwLvevhvLPma0V9k_ebXr3LkrM1bQnLYz0ZmywIo`
2. Thumbnail 1: Profile view
3. Thumbnail 2: 3D printed gear
4. Thumbnail 3: Layer adhesion
5. Thumbnail 4: Texture macro

#### Field Reports (from HTML template)
1. MARK_TECH_01 - 5 stars - Drone frame components
2. V_PROTO_LABS - 4 stars - Engine bay bracket
3. ENG_SMITH - 5 stars - Surface finish

#### Visual Documentation
- Report #842, #721, #655, #512

#### Engineering Specs
- Tensile Strength: 85 MPa (85%)
- Heat Deflection: 80°C (75%)
- Stiffness: 6.2 GPa (95%)

## Definition of Done

- [ ] Product page renders correctly for Carbon Fiber PETG
- [ ] All sections match HTML template design
- [ ] Next Link navigation works throughout
- [ ] Material cards link to product pages
- [ ] All images optimized with next/image
- [ ] Animations implemented with motion
- [ ] Responsive design on all breakpoints
- [ ] Keyboard navigation works
- [ ] Screen reader support verified
- [ ] No hardcoded data in components
- [ ] TypeScript types defined and used
- [ ] Linter passes without errors

## Notes

- Use Lucide React icons instead of Material Symbols
- Follow existing component patterns from other pages
- Maintain consistency with design system
- Ensure dark mode support (default in this project)
- Use motion for all animations, not CSS keyframes
