# Responsive Navbar with Theme Switching - Implementation Plan

## Overview
Create a fully responsive navbar with mobile menu and dark/light theme toggle functionality for the Craft Filament website.

## Current State Analysis

### Existing Navbar
- Desktop-only navigation with hardcoded dark mode
- Mobile menu button exists but no implementation
- No theme switching capability
- Links: Materials, About Us, Technical Specs, Eco-Thread, Community
- Shop button visible on sm+ screens

### Theme Configuration
- Dark mode hardcoded in `app/layout.tsx` (line 30)
- CSS variables already configured for light/dark modes in `app/globals.css`
- Custom colors defined: `--eco-green`, `--background-dark`, `--surface-dark`, `--border-dark`

## Implementation Architecture

### Component Structure
```
components/
├── layout/
│   ├── navbar.tsx (update - responsive with mobile menu)
│   └── theme-provider.tsx (new)
├── ui/
│   └── theme-toggle.tsx (new)
```

### Data Flow
```
RootLayout
  └── ThemeProvider (wraps entire app)
      └── Navbar (consumes theme)
          ├── Desktop Nav
          └── Mobile Menu (slide-in with motion)
```

## Implementation Steps

### Step 1: Install Dependencies
```bash
pnpm add next-themes
```

**Why:** `next-themes` is the standard solution for theme management in Next.js, providing:
- SSR-safe theme detection
- LocalStorage persistence
- System preference detection
- No flash of unstyled content

### Step 2: Create ThemeProvider Component
**File:** `components/layout/theme-provider.tsx`

**Requirements:**
- Wrap children with `ThemeProvider` from `next-themes`
- Set `attribute="class"` for class-based theming
- Set `defaultTheme="dark"` to match current design
- Set `enableSystem` to respect system preferences
- Set `disableTransitionOnChange` to prevent jarring theme switches

**Implementation:**
```tsx
"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children, ...props }: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
```

### Step 3: Create ThemeToggle Component
**File:** `components/ui/theme-toggle.tsx`

**Requirements:**
- Client component with `"use client"`
- Use `useTheme` hook from `next-themes`
- Display Sun icon for light mode, Moon icon for dark mode
- Smooth transition animation using motion
- Accessible with proper ARIA labels
- Handle mounted state to prevent hydration mismatch

**Implementation Details:**
- Use `Moon` and `Sun` icons from lucide-react
- Motion animation: `rotate-180` on toggle
- Button with `variant="ghost"` from Shadcn UI
- Size: `icon` variant

### Step 4: Update Root Layout
**File:** `app/layout.tsx`

**Changes:**
1. Remove hardcoded `className="dark"` from `<html>` tag
2. Import `ThemeProvider` from `components/layout/theme-provider`
3. Wrap `{children}` with `<ThemeProvider>`

**Before:**
```tsx
<html lang="en" className="dark">
  <body>{children}</body>
</html>
```

**After:**
```tsx
<html lang="en" suppressHydrationWarning>
  <body>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  </body>
</html>
```

**Note:** `suppressHydrationWarning` is needed on `<html>` to prevent hydration mismatch warnings from theme switching.

### Step 5: Update Navbar with Mobile Menu
**File:** `components/layout/navbar.tsx`

**New Features:**

#### Desktop Navbar (lg+ screens)
- Keep existing navigation links
- Add ThemeToggle button between nav links and Shop button
- Layout: Logo | Nav Links | ThemeToggle | Shop Button

#### Mobile Menu (< lg screens)
- Slide-in menu from right side
- Full-screen overlay with backdrop blur
- Animated with motion (slide-in from x: 100%)
- Contains all navigation links
- Theme toggle at top of mobile menu
- Close button (X icon)
- Click outside to close
- Smooth entrance/exit animations

#### Responsive Behavior
- **Mobile (< lg):** Show hamburger menu, hide desktop nav
- **Desktop (lg+):** Show desktop nav, hide hamburger menu

**State Management:**
```tsx
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
```

**Mobile Menu Structure:**
```tsx
{/* Mobile Menu Overlay */}
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: isMobileMenuOpen ? 1 : 0 }}
  onClick={() => setIsMobileMenuOpen(false)}
  className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
/>

{/* Mobile Menu Panel */}
<motion.div
  initial={{ x: "100%" }}
  animate={{ x: isMobileMenuOpen ? 0 : "100%" }}
  transition={{ type: "spring", damping: 25, stiffness: 200 }}
  className="fixed top-0 right-0 h-full w-80 bg-background-dark z-50 lg:hidden"
>
  {/* Close button */}
  {/* Theme toggle */}
  {/* Navigation links */}
</motion.div>
```

### Step 6: Theme Toggle Placement

#### Desktop Navbar
- Position: Between nav links and Shop button
- Style: Ghost button, icon-only
- Hover effect: Subtle brightness change

#### Mobile Menu
- Position: Top of menu panel, below close button
- Style: Full-width button with icon and text
- Text: "Dark Mode" / "Light Mode"

## Design Specifications

### Colors
- **Primary:** #0df2f2 (cyan)
- **Background Dark:** #0a0d0d
- **Surface Dark:** #162525
- **Border Dark:** #224949

### Typography
- **Font:** Space Grotesk (display), JetBrains Mono (mono)
- **Nav Links:** text-xs font-bold uppercase tracking-widest
- **Mobile Links:** text-lg font-medium

### Spacing
- **Navbar Height:** h-20 (80px)
- **Mobile Menu Width:** w-80 (320px)
- **Desktop Nav Gap:** gap-10
- **Mobile Link Padding:** py-4 px-6

### Animations
- **Mobile Menu Slide:** spring animation with damping 25, stiffness 200
- **Theme Toggle:** rotate-180 with duration 300ms
- **Hover Effects:** brightness-110 on buttons

### Accessibility
- **Keyboard Navigation:** All buttons focusable
- **ARIA Labels:** Proper labels on all interactive elements
- **Focus Indicators:** ring-offset-background focus-visible:ring-2
- **Screen Reader Support:** Proper semantic HTML

## Responsive Breakpoints
- **Mobile:** < 1024px (lg breakpoint)
- **Desktop:** ≥ 1024px (lg breakpoint)

## Testing Checklist
- [ ] Theme toggles between light and dark modes
- [ ] Theme persists on page refresh
- [ ] Theme respects system preference when enableSystem is true
- [ ] Mobile menu opens and closes smoothly
- [ ] Mobile menu closes when clicking outside
- [ ] Mobile menu closes when clicking a navigation link
- [ ] Theme toggle works in both desktop and mobile
- [ ] No hydration warnings in console
- [ ] Keyboard navigation works for all interactive elements
- [ ] Focus indicators are visible
- [ ] Responsive behavior works at different screen sizes

## Future Enhancements
- Add cart icon with item count
- Add user account dropdown
- Add search functionality
- Add language switcher
- Implement nested mobile menu for subpages

## Dependencies
- `next-themes` - Theme management
- `motion` - Already installed for animations
- `lucide-react` - Already installed for icons

## Notes
- The current design is dark-first, so defaultTheme="dark" is appropriate
- All CSS variables are already configured for both light and dark modes
- The mobile menu should use motion for smooth animations
- Consider adding a "Shop" link in mobile menu since the Shop button is hidden on mobile
