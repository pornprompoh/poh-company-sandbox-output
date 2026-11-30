# DESIGN.md

## 1. Visual Direction & Hierarchy
- **Style:** Minimalist, focused, and high-contrast for long-term study sessions.
- **Color Palette:** Deep Slate background with Sky Blue accents for primary actions.
- **Typography:** Inter (sans-serif) with `tabular-nums` for statistics to ensure alignment.

## 2. CSS Custom Properties (:root)
```css
:root {
  --bg-app: #0f172a;
  --bg-surface: #1e293b;
  --text-primary: #f8fafc;
  --text-secondary: #94a3b8;
  --accent: #38bdf8;
  --accent-hover: #0ea5e9;
  --error: #ef4444;
  --success: #22c55e;
  --radius-md: 8px;
  --radius-lg: 12px;
  --spacing-4: 4px;
  --spacing-8: 8px;
  --spacing-16: 16px;
  --spacing-24: 24px;
}
```

## 3. Responsive Grid & Layout
- **Desktop (1440px):** 1200px max-width container, centered. Sidebar navigation (240px) + Main Content area.
- **Mobile (390px):** Full-width container with 16px horizontal padding. Bottom navigation bar for mobile-first accessibility.
- **Touch Targets:** All interactive elements (buttons, cards) must be >= 44px height.

## 4. Component & UI State Matrix
- **Loading:** Skeleton screens using pulse animation on card containers.
- **Empty:** Illustration + "Create your first deck" CTA button (44px height).
- **Error:** Toast notification with red border (#ef4444) and white text.
- **Hover:** Cards lift slightly (transform: translateY(-2px)) with shadow transition.
- **Focus-Visible:** 2px solid #38bdf8 outline with 2px offset.

## 5. Accessibility
- Contrast Ratio: Text (f8fafc) on Surface (1e293b) = 12.6:1 (Passes WCAG AAA).
- Focus states are mandatory for keyboard navigation.