# CEO / Manager Handoff

- Project: todo-app
- Mode: Revision / Feedback Loop
- Action: `route_next`
- Next Node: `backend_dev`
- Retries: 0/3

## Directives
### Backend/Dev Handoff
- Fix `src/server.js` using `node:http` to correctly serve `public/index.html` at `/` and handle API endpoints.
- Ensure `package.json` includes `start`, `build`, and `test` scripts.
- Verify the server starts successfully on port 4100 before handing off to QA.
