# SPEC.md: Hello-World Project

## Overview
A minimalist, single-page web application that displays a greeting and provides a user-controlled theme toggle between Light and Dark modes.

## Goals
- Provide a clean, accessible 'Hello, World!' interface.
- Implement a persistent theme toggle mechanism.
- Ensure responsive design across devices.

## Data Entities
- **ThemeState** (Local State):
  - `mode`: String (Enum: 'light', 'dark')
  - Default: 'light'
  - Persistence: localStorage

## User Flows
### 1. View Greeting
- Given the user opens the page
- When the page loads
- Then the text 'Hello, World!' is displayed in the center of the viewport.

### 2. Toggle Theme
- Given the user is on the page
- When the user clicks the 'Toggle Theme' button
- Then the background and text colors invert (Light <-> Dark)
- And the preference is saved to localStorage.

## Acceptance Criteria
- **UI:** The page must be centered vertically and horizontally.
- **Persistence:** Upon page refresh, the last selected theme must persist.
- **Edge Cases:** If localStorage is empty, default to 'light' mode.