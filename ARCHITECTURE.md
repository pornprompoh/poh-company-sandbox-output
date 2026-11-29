# ARCHITECTURE.md: Hi Project Architecture

## 1. Directory Structure (1-File-1-Responsibility)
```
. 
├── public/
│   ├── index.html       # Single Page View Shell
│   ├── styles.css       # Layout & Typography Styles
│   └── app.js           # Client-side Fetch & DOM Mounting
├── db/
│   └── migrations/
│       └── 001_init.sql # Database Migration (No-op placeholder for standard structure)
├── package.json         # Project metadata & npm scripts
├── server.mjs           # Node.js Built-in HTTP Static & API Server
└── server.test.mjs      # Server Integration Tests
```

## 2. Server Architecture & Runtime Strategy
- **Zero-Dependency Core:** Built using Node.js standard modules (`node:http`, `node:fs`, `node:path`, `node:url`).
- **Single-Port Architecture:** Serves static frontend assets (`public/`) and API routes over a single HTTP port.
- **Port & Host Strategy:** Binds to `process.env.PORT` (default: `4100`) on `127.0.0.1`.
- **Testable Factory Pattern:** `server.mjs` exports `createAppServer()` returning `http.Server`. Directly executing `node server.mjs` triggers `server.listen(PORT, '127.0.0.1')`.

## 3. Single Source of Truth REST API Contract

| HTTP Method | Path | Request JSON / Query | Success Status | Success Response JSON | Error Status & JSON |
|---|---|---|---|---|---|
| `GET` | `/api/health` | None | `200 OK` | `{
  "ok": true
}` | N/A |
| `GET` | `/api/greeting` | None | `200 OK` | `{
  "message": "Hi",
  "alignment": "center"
}` | `404 Not Found` <br> `{
  "error": "Greeting dynamic state not found"
}` |

### API Specifications & Validation Rules
1. `GET /api/health`
   - **Purpose:** System health check.
   - **Response:** `200 OK` -> `{"ok": true}`.
2. `GET /api/greeting`
   - **Purpose:** Retrieve default greeting message and presentation parameters.
   - **Response:** `200 OK` -> `{"message": "Hi", "alignment": "center"}`.

## 4. Database Strategy
- **Requirement:** Database is NOT required for this project as state is fully static.
- **Persistence:** Static API contract and client-side web presentation.