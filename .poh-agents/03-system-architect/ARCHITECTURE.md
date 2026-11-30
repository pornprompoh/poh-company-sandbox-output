# ARCHITECTURE.md

## Directory Structure
```
.
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── server.mjs
├── db/
│   └── migrations/
│       └── 001_init.sql
├── package.json
└── README.md
```

## Single-Port Node.js Server
- **Entry Point:** `server.mjs`
- **Static Files:** Served from `public/`
- **API Endpoints:** All under `/api/*`
- **Health Check:** `GET /api/health` returns HTTP 200 `{ "ok": true }`

## Database Strategy
- **Zero Heavy Database:** Data stored in memory or a simple JSON file

## API Contract
```json
{
  "version": 1,
  "appType": "fullstack",
  "serverEntry": "server.mjs",
  "requiredExports": ["createAppServer"],
  "staticFiles": ["public/index.html"],
  "endpoints": [
    { "method": "GET", "path": "/api/health", "expectedStatus": 200, "responseKeys": ["ok"] }
  ]
}
```