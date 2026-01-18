# Community Page Implementation Plan

## Overview
Create a dedicated community page at `/community` that showcases user prints, features a maker of the month, provides Discord integration, and includes a newsletter signup for print farm updates.

## Template Reference
- Source: `template/stitch_craft_filament_landing_page_hero/craft_filament_community/code.html`
- Design: Dark theme with cyan (#0df2f2) primary accents
- Key Features: Masonry grid, hero section, Discord integration, newsletter form

## Asset Strategy
Use only local images from `public/assets/`:
- `print_farm_1.jpg` through `print_farm_6.jpg` - Community print gallery
- `drone_frame.png` - Featured print (X-Frame Drone Body)
- `cf_petg.png`, `cf_pla.png`, `cf_asa.png` - Material type indicators
- Other assets as needed for visual elements

## Component Architecture

### 1. Data Layer (`data/community.ts`)
Create TypeScript interfaces and data arrays:

```typescript
interface CommunityPrint {
  id: string;
  title: string;
  image: string;
  likes: number;
  tags: {
    material: string;
    specs?: string;
  };
}

interface MakerOfTheMonth {
  name: string;
  description: string;
  image: string;
  portfolioUrl: string;
  interviewUrl: string;
}

interface FarmStats {
  tolerance: string;
  uptime: string;
  betaProfiles: number;
  successRate: string;
}
```

### 2. Section Components

#### A. `MakerOfTheMonth` Section
- **Location:** `components/sections/community/maker-of-month.tsx`
- **Features:**
  - Hero-style layout with background image
  - Gradient overlay for text readability
  - "Maker of the Month" badge
  - Two CTA buttons: "View Portfolio" and "Read Interview"
  - Uses `drone_frame.png` as background
- **Tech:** `next/image` with priority, motion for hover effects

#### B. `JoinCollective` Section
- **Location:** `components/sections/community/join-collective.tsx`
- **Features:**
  - Glowing cyan border effect (`.glow-cyan` custom CSS)
  - Discord integration with live user count
  - Animated pulse indicator
  - "Join Discord" CTA button
  - Floating forum icon in background
- **Tech:** Lucide React icons, motion animations

#### C. `PrintShowcase` Section
- **Location:** `components/sections/community/print-showcase.tsx`
- **Features:**
  - Filter buttons: Latest, Trending, Tutorials
  - Masonry grid layout (CSS columns)
  - Print cards with:
    - Image with hover zoom
    - Title
    - Like count with heart icon
    - Material and spec tags
  - Responsive: 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop)
- **Tech:** CSS columns for masonry, motion for card hover effects
- **Images:** Map over `print_farm_*.jpg` files

#### D. `PrintFarmNews` Section
- **Location:** `components/sections/community/print-farm-news.tsx`
- **Features:**
  - Newsletter signup form with email input
  - Stats grid showing:
    - Avg Tolerance: 0.02mm
    - Farm Uptime: 4.2k hrs
    - Beta Profiles: 12
    - Success Rate: 98%
- **Tech:** React Hook Form with Zod validation, Shadcn Input component

### 3. Page Structure (`app/community/page.tsx`)
```
Community Page
├── Navbar (shared)
├── Main Content
│   ├── MakerOfTheMonth Section
│   ├── JoinCollective Section
│   ├── PrintShowcase Section
│   └── PrintFarmNews Section
└── Footer (shared)
```

## Implementation Steps

### Step 1: Create Data File
- Create `data/community.ts`
- Define TypeScript interfaces
- Create arrays for:
  - `communityPrints` (6-8 items using print_farm images)
  - `makerOfTheMonth` (single object)
  - `farmStats` (single object)

### Step 2: Create Section Components
- Create directory: `components/sections/community/`
- Build each section component following the atomic design pattern
- Use motion for animations
- Ensure accessibility (keyboard navigation, alt text, ARIA labels)

### Step 3: Create Community Page
- Create `app/community/page.tsx`
- Import and compose all section components
- Add motion for page load animation
- Ensure responsive design

### Step 4: Update Navbar
- Modify `components/layout/navbar.tsx`
- Update `navLinks` array to point to `/community` instead of `#community`
- Maintain existing styling and functionality

### Step 5: Add Custom CSS (if needed)
- Add `.glow-cyan` class to `app/globals.css` if not present
- Add `.masonry-grid` responsive classes if needed
- Ensure all custom CSS follows Tailwind v4 patterns

## Design Patterns to Follow

### 1. Image Optimization
```typescript
<Image
  src="/assets/image.jpg"
  alt="Descriptive text"
  width={800}
  height={600}
  priority={isHero}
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

### 3. Form Validation
```typescript
const form = useForm({
  resolver: zodResolver(newsletterSchema),
});
```

## Accessibility Checklist
- [ ] All images have descriptive alt text
- [ ] All interactive elements are keyboard accessible
- [ ] Focus indicators on all interactive elements
- [ ] Semantic HTML elements used throughout
- [ ] Color contrast meets WCAG AA standards
- [ ] ARIA labels where needed

## Performance Considerations
- Hero images use `priority` prop
- Below-fold images lazy loaded
- Explicit aspect ratios to prevent CLS
- Motion animations use GPU-accelerated properties
- Component code splitting via Next.js automatic splitting

## Testing Checklist
- [ ] Page renders correctly on mobile (375px)
- [ ] Page renders correctly on tablet (768px)
- [ ] Page renders correctly on desktop (1280px+)
- [ ] All links navigate correctly
- [ ] Form validation works
- [ ] Animations are smooth
- [ ] Images load and display properly
- [ ] No console errors

## Notes
- The community page will have its own footer (as per template)
- Discord integration is UI-only (no actual API connection in Phase 1)
- Newsletter form will be client-side only (no backend in Phase 1)
- Filter buttons (Latest, Trending, Tutorials) will be UI-only in Phase 1
- Masonry grid uses CSS columns (not JavaScript masonry libraries)
