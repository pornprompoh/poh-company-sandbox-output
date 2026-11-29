# DESIGN.md: Hi Project

## 1. Design Tokens
```css
:root {
  /* Colors */
  --bg-canvas: #ffffff;
  --bg-surface: #f9fafb;
  --text-primary: #111827;
  --text-secondary: #6b7280;
  --accent: #2563eb;
  
  /* Typography */
  --font-sans: 'Inter', system-ui, sans-serif;
  --text-base: 16px;
  --text-display: 72px;
  --font-weight-bold: 700;
  
  /* Spacing & Layout */
  --spacing-4: 4px;
  --spacing-8: 8px;
  --spacing-16: 16px;
  --radius-md: 8px;
}
```

## 2. Layout & Component Specs
- **Viewport:** Full-screen flex container, centered alignment.
- **Typography:** Use `tabular-nums` for consistency. Text must be `h1` with `line-height: 1`.
- **Accessibility:** WCAG AA compliant (Contrast ratio > 7:1 for text).

## 3. Interaction & States
- **Loading:** Minimal skeleton pulse on the container.
- **Error:** Inline message with a retry button (44px height).
- **Focus-Visible:** 2px solid ring around interactive elements with 2px offset.

## 4. Responsive Rules
- **Desktop (1440px):** Max-width container 1200px, centered. Font size 72px.
- **Mobile (390px):** Fluid container with 16px padding. Font size 48px. Zero horizontal overflow. Tap targets >= 44px.