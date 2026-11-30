# DESIGN.md: Mook Love Website

## 1. Visual Direction
- **Theme:** Romantic, Soft, Dreamy, Minimalist.
- **Palette:** Soft Pink (#FFF0F5), Rose Gold (#B76E79), Deep Berry (#880E4F) for text.
- **Typography:** Serif for headings (Playfair Display), Sans-serif for body (Inter).

## 2. CSS Custom Properties (:root)
```css
:root {
  --bg-color: #FFF0F5;
  --surface-color: #FFFFFF;
  --text-primary: #880E4F;
  --text-secondary: #D81B60;
  --accent-color: #F48FB1;
  --border-radius: 24px;
  --spacing-base: 8px;
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
}
```

## 3. Responsive Grid & Layout
- **Desktop (1440px):** Max-width 1200px, centered container. 12-column grid.
- **Mobile (390px):** Full width with 16px padding. Touch targets >= 44px.
- **Constraint:** No horizontal overflow allowed.

## 4. UI States
- **Loading:** Soft pink pulse animation.
- **Empty:** Heart icon placeholder with "Waiting for Mook..." text.
- **Error:** Gentle toast notification with #D32F2F text.
- **Hover:** Scale transform 1.05x on interactive elements.
- **Focus-Visible:** 2px solid #880E4F outline with 4px offset.