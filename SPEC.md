# SPEC.md: Hi Project

## Overview
A minimal static web page designed to display the greeting "Hi" centered on the viewport.

## Goals
- Provide a clean, responsive, and accessible entry point for the "Hi" application.
- Ensure zero external dependencies for maximum performance and reliability.

## Data Entities
- **PageContent** (Static)
  - `message`: String (Default: "Hi")
  - `alignment`: String (Default: "center")

## User Flows
### 1. View Greeting
- **Given** the user navigates to the root URL
- **When** the page loads
- **Then** the user sees "Hi" displayed in the center of the screen.

## Acceptance Criteria
- **Given** the browser is opened
- **When** the page is rendered
- **Then** the text "Hi" must be visible.
- **And** the text must be horizontally and vertically centered.
- **And** the page must be responsive to different screen sizes.

## Edge Cases
- **Empty State:** N/A (Static content).
- **Invalid Viewport:** The text must remain visible even on small mobile devices.