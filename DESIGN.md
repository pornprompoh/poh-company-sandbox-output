# DESIGN.md

## Design Tokens
- **Colors**:
  - `primary`: #222222
  - `secondary`: #333333
  - `accent`: #4CAF50
  - `background`: #111111
  - `text`: #E0E0E0
  - `error`: #FF4136
  - `loading`: #6200EE
  - `empty`: #333333

- **Typography**:
  - `body`: 'Roboto', sans-serif
  - `heading`: 'Lato', sans-serif

- **Spacing**:
  - `base`: 16px
  - `small`: 8px
  - `medium`: 24px
  - `large`: 48px

- **Radius**:
  - `small`: 4px
  - `medium`: 8px
  - `large`: 12px

- **Shadows**:
  - `shadow`: 0 4px 8px rgba(0, 0, 0, 0.25)

## Component & Layout Spec
### Navigation
- **Desktop** (1440px):
  - Header: `height: 64px`, `padding: 0 32px`
  - Footer: `height: 64px`, `padding: 0 32px`
- **Mobile** (390px):
  - Header: `height: 48px`, `padding: 0 16px`
  - Footer: `height: 48px`, `padding: 0 16px`

### Empty State
- **Desktop** (1440px):
  - `height: 100vh`, `display: flex`, `justify-content: center`, `align-items: center`
  - `color: #E0E0E0`
- **Mobile** (390px):
  - `height: 100vh`, `display: flex`, `justify-content: center`, `align-items: center`
  - `color: #E0E0E0`

### Loading State
- **Desktop** (1440px):
  - `height: 100vh`, `display: flex`, `justify-content: center`, `align-items: center`
  - `color: #6200EE`
- **Mobile** (390px):
  - `height: 100vh`, `display: flex`, `justify-content: center`, `align-items: center`
  - `color: #6200EE`

### Error State
- **Desktop** (1440px):
  - `height: 100vh`, `display: flex`, `justify-content: center`, `align-items: center`
  - `color: #FF4136`
- **Mobile** (390px):
  - `height: 100vh`, `display: flex`, `justify-content: center`, `align-items: center`
  - `color: #FF4136`

### Interactions
- **Buttons**:
  - `background-color`: `primary`
  - `color`: `text`
  - `border-radius`: `large`
  - `padding`: `8px 16px`
  - `transition`: `background-color 0.3s`
  - `hover`: `background-color: accent`
- **Forms**:
  - `input`: `border: 1px solid #333333`, `padding: 8px`
  - `label`: `color: #E0E0E0`
  - `focus`: `border: 1px solid accent`

## Responsive Rules
- **Desktop (1440px)**:
  - `max-width: 1440px`
  - `margin: auto`
- **Mobile (390px)**:
  - `max-width: 390px`
  - `overflow-x: hidden`
  - `input, button`: `font-size: 14px`
  - `label`: `font-size: 12px`

## Component Hierarchy
- **Header**
  - **Logo**: `width: 120px`
  - **Navigation Links**: `flex: 1`
  - **User Profile**: `width: 80px`
- **Footer**
  - **Copyright**: `font-size: 12px`
  - **Navigation Links**: `flex: 1`
  - **Contact Info**: `font-size: 12px`

## Summary
The design is minimalist and dark-themed, with clear spacing and typography. The application is responsive, ensuring a seamless experience on both desktop and mobile devices. Frontend and Backend teams should focus on implementing the specified components and ensuring the application is fully functional and visually consistent.