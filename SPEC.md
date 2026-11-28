# SPEC.md: Todo App

## Overview
A minimal, dark-mode Todo application with a Node.js backend, supporting CRUD operations and responsive design.

## Goals
- Provide a functional, responsive Todo list.
- Implement a lightweight Node.js server.
- Ensure CI/CD readiness with standard scripts.

## Requirements
- **Functional**: Add, toggle, delete todos. API endpoints: `/api/todos` (CRUD), `/api/health` (200 OK).
- **Non-Functional**: Dark mode theme, responsive (390px - 1440px), Node.js server on port 4100.

## User Stories
- As a user, I want to add a todo so I can track my tasks.
- As a user, I want to toggle completion status so I can manage progress.
- As a user, I want to delete a todo so I can remove unnecessary items.

## Acceptance Criteria
- Server starts on port 4100.
- UI renders correctly on mobile and desktop.
- API returns expected JSON responses.
- `npm run start`, `npm run build`, and `npm run test` execute successfully.

## Edge Cases
- Empty todo input handling.
- Server port conflict management.
- Persistence across page refreshes (in-memory or local storage).