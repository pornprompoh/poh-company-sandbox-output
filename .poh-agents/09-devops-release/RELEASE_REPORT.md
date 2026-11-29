# Release Report

- Project: Mooky
- Mode: **single_repo**
- Repository: https://github.com/pornprompoh/poh-company-sandbox-output
- Branch: `feat/software-house-mooky`
- Base Branch: `main`
- Pull Request (#6, created): https://github.com/pornprompoh/poh-company-sandbox-output/pull/6
- Commits in Branch: 4

## PR Description
## Summary
Adds a static, responsive love card page for **Mook** with a cute pastel pink UI. The page works locally by opening `index.html` without any server.

## Implemented Features
- `index.html` and `style.css` placed in the repository root.
- Center‑aligned card with pastel pink background, white container, and animated beating heart.
- Thai‑friendly Google Font **Mali** (or Prompt) loaded via `<link>` from Google Fonts.
- Fully responsive layout for desktop (1440 px) and mobile (390 px) viewports.

## Files Changed
- `index.html`
- `style.css`

## QA Verification
- Build: **SKIPPED** (no build script).
- Test: **SKIPPED**.
- Dev Server: **SKIPPED**.
- All checks passed in the visual audit.

## Visual Review (Playwright)
- **1440 px** – layout correct, no overflow, no console errors.
- **390 px** – layout correct, no overflow, no console errors.
- Deterministic layout checks: **PASS** (6 checks).

*Note:* Contrast of the footer text `ด้วยรักจากใจ` is low; consider darkening the pink to meet WCAG AA.

## Local Usage
1. Save both files in the same folder.
2. Double‑click `index.html` in any browser to view the love card.
