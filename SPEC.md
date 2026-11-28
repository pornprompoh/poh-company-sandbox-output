# SPEC.md

## Overview
A minimalist Dark Mode Expense Tracker application for tracking daily spending with category-based filtering.

## Data Entities
- **Expense**: { id: UUID, title: string, amount: number, category: 'Food' | 'Transport' | 'Bills' | 'Other', created_at: timestamp }

## Functional Requirements
1. **Dashboard**: Display total balance and list of expenses.
2. **CRUD**: Add new expense, view all, delete existing.
3. **Filtering**: Filter list by category.
4. **Persistence**: JSON-based storage mimicking SQL structure.

## Non-Functional Requirements
- **Responsive**: 1440px (Desktop) and 390px (Mobile).
- **Tech Stack**: Node.js (Zero-dependency), Vanilla JS/CSS.
- **Theme**: Dark Mode Minimalist.

## Acceptance Criteria
- API returns correct JSON structure for all endpoints.
- UI updates immediately upon successful POST/DELETE.
- Empty state shown when no data exists.
- Validation: Amount must be > 0, title must not be empty.