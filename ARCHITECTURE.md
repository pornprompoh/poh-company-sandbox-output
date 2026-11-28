# ARCHITECTURE.md

## Directory Structure
- `public/index.html`
- `public/styles.css`
- `public/app.js`
- `server.mjs`
- `server.test.mjs`
- `package.json`
- `db/migrations/001_init.sql`

## API Contract
### GET /api/health
- **HTTP Method:** GET
- **Exact Path:** /api/health
- **Request JSON Fields:** None
- **Success Status Code:** 200
- **Exact Response JSON Shape:** { "ok": true }
- **Error Response Shape:** None

## SQL Migration
```sql
CREATE TABLE IF NOT EXISTS theme_state (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  mode TEXT NOT NULL DEFAULT 'light'
);
```

## Summary
UI/UX Designer: Define color palette for Light mode (White bg, Black text) and Dark mode (Black bg, White text), and design button component for theme switching.