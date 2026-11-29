# Release Report

- Project: Mooky
- Mode: **single_repo**
- Repository: https://github.com/pornprompoh/poh-company-sandbox-output
- Branch: `feat/software-house-mooky`
- Base Branch: `main`
- Pull Request (#6, updated): https://github.com/pornprompoh/poh-company-sandbox-output/pull/6
- Commits in Branch: 12

## PR Description
# Summary
Added a cute, pastel‑themed love card for Mook and fixed missing asset references. The layout is fully responsive down to 390 px without horizontal overflow.

## Implemented Features
- Created `index.html` with the love‑card markup.
- Updated `style.css` to provide a responsive Flexbox layout that centers the card and adapts to narrow viewports.
- Fixed broken image/script links that prevented assets from loading.

## QA Gate Verification
- **Build**: PASS (exit 0, 126 ms)
- **Test**: PASS (exit 0, 262 ms)
- **Dev Server**: PASS – GET `/` returned HTTP 200 on port 4100.

## Visual Review (1440px / 390px)
- All deterministic Playwright layout checks passed.
- No horizontal overflow, visible content correct, no console or page errors.
- Screenshots captured at both viewports confirm the card is centered and scales gracefully.

## Local Run Commands
```bash
# Install dependencies (if any)
npm install

# Start the development server
npm run start   # runs server.mjs on PORT 4100 (or $PORT)

# Run the test suite
npm test
```

---
*All changes are confined to `index.html` and `style.css`; no secrets or tokens are exposed.*
