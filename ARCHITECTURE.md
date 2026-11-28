# Architecture Overview

## Directory Structure (1‑file‑1‑responsibility)
```
project-root/
├─ src/
│  ├─ server.js               # HTTP server bootstrap, routing registration
│  ├─ routes/
│  │  ├─ health.js            # /api/health endpoint definition
│  │  └─ todos.js             # /api/todos CRUD endpoint definitions
│  ├─ controllers/
│  │  ├─ healthController.js  # health‑check logic
│  │  └─ todoController.js    # request validation, response shaping
│  ├─ models/
│  │  └─ todoModel.js         # in‑memory Todo store + optional file persistence
│  └─ utils/
│     └─ logger.js            # simple console logger wrapper
├─ public/
│  ├─ index.html              # SPA entry point (served at "/")
│  └─ assets/
│     ├─ styles.css           # dark‑mode responsive CSS
│     └─ app.js               # client‑side fetch calls & UI logic
├─ package.json                # scripts: start, build, test
└─ README.md
``` 

## Tech Stack
- **Runtime**: Node.js (v20+)
- **Server**: Native `http` module (no external framework) to keep footprint minimal
- **Client**: Vanilla HTML/CSS/JS (no bundler required for MVP)
- **Data Persistence**: In‑memory array with optional JSON file snapshot (no external DB)
- **Testing**: Jest (unit) + supertest (API integration)

## API Contracts (Data Contracts)
### Health Check
- **GET** `/api/health`
- **Response**: `{ "status": "ok", "timestamp": "ISO8601" }`
- **Status**: `200 OK`

### Todo Collection
- **GET** `/api/todos`
  - **Response**: `[{ "id": "uuid", "text": "string", "completed": false, "createdAt": "ISO8601" }, …]`
  - **Status**: `200 OK`
- **POST** `/api/todos`
  - **Request Body**: `{ "text": "string" }`
  - **Response**: created Todo object (see GET schema)
  - **Status**: `201 Created`
- **PUT** `/api/todos/:id`
  - **Request Body**: `{ "completed": boolean }`
  - **Response**: updated Todo object
  - **Status**: `200 OK`
- **DELETE** `/api/todos/:id`
  - **Response**: `{ "deleted": true }`
  - **Status**: `200 OK`

All responses are `application/json` and include `Cache-Control: no-store`.

## Data Flow
1. **Client** issues a `fetch` request to one of the `/api/todos` endpoints.
2. **Server** (`server.js`) routes the request to the appropriate route file.
3. **Route** forwards to a **Controller** which validates input and orchestrates business logic.
4. **Controller** calls the **Model** (`todoModel.js`).
5. **Model** manipulates the in‑memory array (and optionally writes to `data/todos.json`).
6. Result bubbles back through Controller → Route → Server → Client.

## Database / Persistence Strategy
- **Requires Database?** `false` – the MVP stores todos in a singleton in‑memory array.
- On server start, the model attempts to read `data/todos.json` (if present) to hydrate the store; on each mutation it writes the whole array back, providing simple durability without a relational DB.
- This approach satisfies the “lightweight” non‑functional requirement and keeps the architecture simple for the MVP.

## Build & Deployment
- `npm run start` → `node src/server.js` (listens on `process.env.PORT || 4100`).
- `npm run build` → copies `public/` to `dist/` (optional stub for future bundling).
- `npm test` → runs Jest test suite.

---
*All files respect the 1‑file‑1‑responsibility principle, making the codebase easy to navigate and extend.*