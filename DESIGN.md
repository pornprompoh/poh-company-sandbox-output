# DESIGN.md: Todo App

## Design Tokens
- **Colors**:
  - `primary`: #121212
  - `secondary`: #212121
  - `accent`: #42a5f5
  - `background`: #1a1a1a
  - `text`: #ffffff
  - `border`: #4a4a4a
  - `shadow`: 0 2px 5px rgba(0,0,0,0.25)
- **Typography**:
  - `heading`: 18px Arial, sans-serif
  - `body`: 14px Arial, sans-serif
- **Spacing**:
  - `base`: 16px
  - `large`: 24px
- **Radius**:
  - `small`: 4px
  - `large`: 8px
- **Shadows**:
  - `card`: 0 2px 5px rgba(0,0,0,0.25)

## Component & Layout Spec
- **Navigation**:
  - Header: `h1` with `heading` font, `primary` color, centered
  - Footer: `p` with `body` font, `secondary` color, centered
- **Empty State**:
  - Display: `h2` with `body` font, `text` color, centered
  - Message:

## Responsive Viewport Rules (Required)
- **Desktop (`1440px`):** Multi-column layout with balanced max-width container, visible navigation header, and structured grid spacing.
- **Mobile (`390px`):** Single-column stacked layout, touch-friendly controls (>= 44px hit targets), zero horizontal overflow.
