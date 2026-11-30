# System Architecture — Test-03

## Architecture Overview
Stats Mode**:
   - Random quiz questions from cards.
   - Submit quiz answers, evaluate score & accuracy percentage.
   - Store quiz session / study statistics (`quiz_sessions` or `study_logs`).
   - Table `quiz_results`: `id`, `deck_id`, `total_questions`, `correct_count`, `score_percent`, `created_at`.

Let's design DB schema (`db/migrations/001_init.sql`):
```sql
CREATE TABLE IF NOT EXISTS decks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    created
