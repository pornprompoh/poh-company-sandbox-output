## DESIGN.md

### Design Tokens

```json
{
  "version": 1,
  "theme": {
    "background": "#0f172a",
    "surface": "#1e293b",
    "textPrimary": "#f8fafc",
    "accent": "#38bdf8"
  },
  "typography": {
    "headingDesktopPx": 48,
    "headingMobilePx": 32,
    "bodyPx": 16,
    "fontFamily": "Inter, sans-serif"
  },
  "spacing": {
    "small": 8,
    "medium": 16,
    "large": 24
  },
  "radius": {
    "small": 4,
    "medium": 8,
    "large": 12
  },
  "shadows": {
    "card": "0 4px 6px rgba(0, 0, 0, 0.1)"
  }
}
```

### Component & Layout Spec

#### KPI Summary Cards
- **Layout:** Grid with 3 columns on desktop, 1 column on mobile
- **Card Style:** Rounded corners (medium radius), surface background, padding 16px, shadow card
- **Text Color:** textPrimary
- **Font Size:** headingDesktopPx / headingMobilePx
- **Interaction:** Hover effect (lighter surface color)

#### Transaction List
- **Layout:** Scrollable list with cards
- **Card Style:** Surface background, padding 16px, shadow card
- **Text Color:** textPrimary
- **Font Size:** bodyPx
- **Interaction:** Hover effect (lighter surface color)

#### Empty State
- **Text:** "No transactions found. Add a new one to get started!"
- **Style:** Centered on screen, light text on dark background

#### Loading State
- **Text:** "Loading transactions..."
- **Style:** Centered on screen, light text on dark background

#### Error State
- **Text:** "Failed to load transactions. Please try again later."
- **Style:** Centered on screen, light text on dark background

### Responsive Rules

#### Desktop (1440px)
- **Heading Size:** 48px
- **Body Size:** 16px
- **KPI Cards:** 3 columns
- **Layout:** Max width 1200px, centered
- **Allow Horizontal Overflow:** false

#### Mobile (390px)
- **Heading Size:** 32px
- **Body Size:** 16px
- **KPI Cards:** 1 column
- **Layout:** Max width 100%, centered
- **Allow Horizontal Overflow:** false

### UI States
- **Empty State:** Displayed when no transactions exist
- **Loading State:** Displayed when fetching data from the server
- **Error State:** Displayed when an error occurs during data fetching
- **Touch Targets:** All buttons and interactive elements have a minimum size of 44px

### Accessibility
- **Contrast Ratio:** Ensure foreground-to-background color contrast is at least 4.5:1 for body text and 3:1 for headings
- **Text Color:** Never match text color to its container background
- **Focus States:** All interactive elements have clear focus states

### Visual Hierarchy
- **Primary:** KPI Cards, Add Transaction Button
- **Secondary:** Transaction List, Filter Buttons
- **Tertiary:** Empty State, Loading State, Error State