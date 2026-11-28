# Design Specification: Minimal Todo App

## 1. Design Tokens
- **Colors (Dark Mode):**
  - Background: #0f0f0f
  - Surface: #1a1a1a
  - Primary: #3b82f6
  - Text-Primary: #f4f4f4
  - Text-Secondary: #888888
  - Border: #333333
  - Danger: #ef4444
- **Typography:**
  - Font: 'Inter', sans-serif
  - Base Size: 16px
  - Headings: 24px (Bold)
  - Body: 14px (Regular)
- **Spacing:**
  - XS: 4px, S: 8px, M: 16px, L: 24px, XL: 32px
- **Radius:** 8px
- **Shadows:** None (Flat design)

## 2. Layout & Components
- **Main Container:** Centered column, max-width 600px.
- **Header:** Minimalist title with current date.
- **Input Field:** Full-width, border-bottom: 1px solid #333, transparent background.
- **Todo Item:** Flex row, checkbox (left), text (grow), delete button (right, hidden until hover/focus).
- **Empty State:** Centered text 'No tasks yet' with 50% opacity.

## 3. Responsive Rules
- **Mobile (390px):** Padding 16px, font-size 14px, delete button always visible for touch accessibility.
- **Desktop (1440px):** Padding 32px, font-size 16px, hover states enabled for delete button, max-width container constraint.

## 4. Interactions
- **Add:** Press Enter to submit; clear input on success.
- **Toggle:** Strikethrough text + opacity 0.5 when completed.
- **Delete:** Smooth fade-out animation (200ms) before removing from DOM.