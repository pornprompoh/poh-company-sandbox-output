# DESIGN.md: Hello-World System

## 1. Design Tokens
### Colors (CSS Custom Properties)
- `:root` (Light Mode):
  --bg-canvas: #FFFFFF;
  --bg-surface: #F9FAFB;
  --text-primary: #111827;
  --text-secondary: #6B7280;
  --border-subtle: #E5E7EB;
  --accent: #2563EB;
  --accent-hover: #1D4ED8;

- `[data-theme='dark']`:
  --bg-canvas: #030712;
  --bg-surface: #111827;
  --text-primary: #F9FAFB;
  --text-secondary: #9CA3AF;
  --border-subtle: #374151;
  --accent: #3B82F6;
  --accent-hover: #60A5FA;

### Typography & Spacing
- Font: Inter, system-ui, sans-serif.
- Spacing: 4px, 8px, 16px, 24px, 32px.
- Radius: 8px (Buttons), 12px (Cards).
- Tabular-nums: Enabled for all numeric data.

## 2. Component Specs
### Theme Toggle Button
- Size: Min 44px height/width for touch targets.
- Padding: 12px 24px.
- Interaction: Focus-visible ring (2px solid var(--accent)).
- Hover: Transition 0.2s ease-in-out.

## 3. Layout & Responsive Rules
### Desktop (1440px)
- Container: Max-width 800px, centered.
- Alignment: Flexbox, justify-content center, align-items center, min-height 100vh.

### Mobile (390px)
- Container: Full width with 16px horizontal gutters.
- Overflow: `overflow-x: hidden` enforced.
- Stack: Vertical centering maintained.

## 4. Interaction States
- Loading: Skeleton state (if needed) uses `--bg-surface` pulse.
- Focus-Visible: High-contrast outline for accessibility (WCAG AA+).
- Error: Inline alert with `--danger` color (if theme fails to persist).