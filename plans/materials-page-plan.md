# Materials Page Implementation Plan

## Overview
Create a dedicated materials page at `/materials` showcasing PLA, PETG, and ASA Pro filaments with technical data sheets (TDS) and comparison tables.

## Template Reference
- Source: `template/stitch_craft_filament_landing_page_hero/craft_filament_materials_page/code.html`
- Design: Dark theme with cyan (#0df2f2) primary accents
- Key Features: Material cards grid, TDS comparison table, custom profile CTA

## Asset Strategy
Use only local images from `public/assets/`:
- `pla_filament.png` - PLA Series card image
- `petg_filament.png` - PETG Series card image
- `ASA_filament.png` - ASA Pro card image
- Other assets as needed for visual elements

## Component Architecture

### 1. Data Layer (`data/materials.ts`)
Create TypeScript interfaces and data arrays:

```typescript
interface Material {
  id: string;
  name: string;
  image: string;
  badge: string;
  icon: string; // Lucide icon name
  description: string;
}

interface TDSSpec {
  property: string;
  testMethod: string;
  pla: string;
  petg: string;
  asa: string;
}
```

### 2. Section Components

#### A. `MaterialCard` Component
- **Location:** `components/sections/materials/material-card.tsx`
- **Features:**
  - Image with gradient overlay
  - Badge (PRECISION, DURABLE, RESISTANT)
  - Material name and icon
  - Description text
  - Two buttons: "Specs" and "Order"
  - Hover effect with glowing border
- **Tech:** `next/image` with proper sizing, Lucide React icons, motion animations
- **Data:** Maps over materials array

#### B. `TDSTable` Component
- **Location:** `components/sections/materials/tds-table.tsx`
- **Features:**
  - Responsive table with overflow-x for mobile
  - Comparison of 3 materials (PLA, PETG, ASA Pro)
  - Properties: Print Temp, Bed Temp, Tensile Strength, Impact Resistance, Heat Deflection
  - Hover effects on rows
  - "Export Full PDF Report" button
- **Tech:** Semantic HTML table, motion for hover effects
- **Data:** Maps over TDS specs array

#### C. `MaterialsFooterCTA` Component
- **Location:** `components/sections/materials/footer-cta.tsx`
- **Features:**
  - Gradient background (from-primary/10 to-transparent)
  - Title and description
  - "Request Profile" button with scale animation
- **Tech:** Gradient utilities, motion animations

### 3. Page Structure (`app/materials/page.tsx`)
```
Materials Page
├── Navbar (shared)
├── Main Content
│   ├── Hero Section ("Engineered Performance")
│   ├── Material Grid (3 cards)
│   ├── TDS Section Header
│   ├── TDS Table
│   └── Footer CTA
└── Footer (shared)
```

## Implementation Steps

### Step 1: Create Data File
- Create `data/materials.ts`
- Define TypeScript interfaces
- Create arrays for:
  - `materials` (3 items: PLA, PETG, ASA Pro)
  - `tdsSpecs` (5 rows of comparison data)

### Step 2: Create Section Components
- Create directory: `components/sections/materials/`
- Build each section component following the atomic design pattern
- Use motion for animations
- Ensure accessibility (keyboard navigation, alt text, ARIA labels)

### Step 3: Create Materials Page
- Create `app/materials/page.tsx`
- Import and compose all section components
- Add motion for page load animation
- Ensure responsive design

### Step 4: Update Navbar
- Modify `components/layout/navbar.tsx`
- Update `navLinks` array to point to `/materials` instead of `/#materials`
- Maintain existing styling and functionality

### Step 5: Add Custom CSS (if needed)
- Add `.glow-border` class to `app/globals.css` if not present
- Ensure all custom CSS follows Tailwind v4 patterns

## Design Patterns to Follow

### 1. Image Optimization
```typescript
<Image
  src="/assets/image.jpg"
  alt="Descriptive text"
  width={400}
  height={256}
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  className="object-cover"
/>
```

### 2. Motion Animations
```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  {/* Content */}
</motion.div>
```

### 3. Table Accessibility
```typescript
<table className="w-full text-left border-collapse min-w-[800px]">
  <thead>
    <tr className="bg-white/5">
      <th className="p-4 text-xs font-bold uppercase tracking-widest">
        Property
      </th>
      {/* More headers */}
    </tr>
  </thead>
  <tbody className="divide-y divide-white/5">
    {/* Table rows */}
  </tbody>
</table>
```

## Accessibility Checklist
- [ ] All images have descriptive alt text
- [ ] All interactive elements are keyboard accessible
- [ ] Focus indicators on all interactive elements
- [ ] Semantic HTML elements used throughout
- [ ] Color contrast meets WCAG AA standards
- [ ] ARIA labels where needed
- [ ] Table has proper headers and captions

## Performance Considerations
- Material card images use lazy loading (below fold)
- Hero section images use `priority` prop
- Explicit aspect ratios to prevent CLS
- Motion animations use GPU-accelerated properties
- Component code splitting via Next.js automatic splitting

## Testing Checklist
- [ ] Page renders correctly on mobile (375px)
- [ ] Page renders correctly on tablet (768px)
- [ ] Page renders correctly on desktop (1280px+)
- [ ] All links navigate correctly
- [ ] Table scrolls horizontally on mobile
- [ ] Animations are smooth
- [ ] Images load and display properly
- [ ] No console errors

## Notes
- The materials page will use the shared footer from the main layout
- Material cards use custom images from public/assets
- TDS table shows comparative data for all 3 materials
- "Specs" and "Order" buttons are UI-only in Phase 1
- "Export Full PDF Report" is UI-only in Phase 1
- "Request Profile" CTA is UI-only in Phase 1
