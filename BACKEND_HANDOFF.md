# Backend Dev Handoff

- Project: todo-app
- Mode: Fix / Revision
- Test Verification: FAIL (exit 1)
- Start Command: `node server.js`
- Health Path: `/api/health`

## Files Written
- `src/controllers/healthController.js`
- `src/controllers/todoController.js`
- `src/models/healthModel.js`
- `src/routes/todoRoutes.js`
- `src/routes/healthRoutes.js`
- `src/server.js`

## Notes
Run the server with 'node server.js' and test with 'node --test tests/server.test.js'. QA can access the API endpoints at http://localhost:4100/api/health and http://localhost:4100/api/todos.
