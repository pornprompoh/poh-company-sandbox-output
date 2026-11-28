# ARCHITECTURE.md

## Project Overview
Expense-Tracker is a minimalist Dark Mode Expense Tracker application for tracking daily spending with category-based filtering.

## Directory Structure
- `backend/`: Contains server-side logic and API endpoints.
- `frontend/`: Contains client-side logic and UI components.
- `db/`: Contains database migration files.

## Tech Stack
- **Backend**: Node.js (Zero-dependency), Vanilla JS/CSS.
- **Frontend**: Vanilla JS/CSS.

## API Contracts
### GET /api/health
- **Response**: `{ "ok": true }`
- **Status Code**: 200

### GET /api/expenses
- **Response**: List of expenses with total balance
- **Status Code**: 200

### POST /api/expenses
- **Request**: `{ "title": string, "amount": number, "category": 'Food' | 'Transport' | 'Bills' | 'Other' }`
- **Response**: Created expense
- **Status Code**: 201

### DELETE /api/expenses/:id
- **Response**: `{ "message": "Expense deleted" }`
- **Status Code**: 200

## Data Flow
1. **Frontend**: Fetches data from API and updates UI.
2. **Backend**: Handles API requests, interacts with database, and returns responses.
3. **Database**: Stores expense data.

## Database Strategy
- **SQL Migration**: `db/migrations/001_init.sql`
- **Persistence**: JSON-based storage mimicking SQL structure.

## Summary
The project is structured with a clear separation of concerns, ensuring that each file and directory has a single responsibility. The backend handles API logic and database interactions, while the frontend manages the user interface and API integration.