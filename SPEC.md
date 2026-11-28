# SPEC.md - Todo App

## Overview
A minimal, dark-mode Todo application with a Node.js backend.

## Goals
- Provide a responsive Todo management interface.
- Implement a lightweight RESTful API for data persistence.
- Ensure dark-mode aesthetics.

## Functional Requirements
- API: GET /api/health, GET/POST/PUT/DELETE /api/todos.
- UI: Add, Toggle (complete/incomplete), Delete todos.
- Server: Node.js, port 4100.

## Non-Functional Requirements
- Responsive design (390px to 1440px).
- Minimalist dark-mode theme.
- Performance: Lightweight footprint.

## User Stories
- As a user, I want to add a todo so I can track my tasks.
- As a user, I want to toggle a todo status so I can mark it as done.
- As a user, I want to delete a todo so I can remove unnecessary items.

## Acceptance Criteria
- API returns 200 OK for health check.
- Todos persist in memory (or file) during session.
- UI updates immediately upon interaction.

## Edge Cases
- Empty todo input handling.
- Server restart clearing data (acceptable for MVP).
- Network latency handling.