# Assessment 03 — PostgreSQL data model

## Implementation

The schema is in `backend/database/migrations/001_initial.sql`. It models organizations, users, memberships, teams, invitations, projects, milestones, tasks, comments, attachments and audit events.

The query layer uses the PostgreSQL `pg` driver and SQL. Explicit SQL keeps the composite keys, checks and migration behavior visible for review. The API still uses its in-memory repositories. Connecting the API to PostgreSQL is a separate integration task.

## Relationships

```mermaid
erDiagram
  ORGANIZATIONS ||--o{ MEMBERSHIPS : has
  USERS ||--o{ MEMBERSHIPS : joins
  ORGANIZATIONS ||--o{ TEAMS : owns
  TEAMS ||--o{ TEAM_MEMBERS : contains
  MEMBERSHIPS ||--o{ TEAM_MEMBERS : participates
  ORGANIZATIONS ||--o{ INVITATIONS : issues
  ORGANIZATIONS ||--o{ PROJECTS : owns
  PROJECTS ||--o{ MILESTONES : includes
  PROJECTS ||--o{ TASKS : includes
  MILESTONES o|--o{ TASKS : groups
  TASKS o|--o{ TASKS : parents
  TASKS ||--o{ COMMENTS : receives
  TASKS ||--o{ ATTACHMENTS : has
  ORGANIZATIONS ||--o{ AUDIT_EVENTS : records
```

Users can belong to multiple organizations through memberships. The organization ID on child records is included in composite foreign keys so related rows must agree on their organization. Project and task relationships are also checked within the project. Membership roles represent organization roles. Platform administrator status is not modeled yet.

## Local setup

Use a PostgreSQL 14 or newer database. From `backend`, install dependencies with `npm ci`. Set `DATABASE_URL` to your local database connection string in the current terminal, then run

~~~sh
npm run db:migrate
npm run db:seed
npm run test:db
~~~

The migration runner applies ordered SQL files in a transaction and records their checksums in `schema_migrations`. Add a new numbered migration for schema changes after the initial migration has been applied. The seed contains synthetic records with fixed IDs and can be repeated.

## Data integrity and concurrency

Foreign keys prevent references to missing records. Checks constrain task status, roles, sizes and version numbers. The pending-invitation index permits one pending invitation per organization and email.

Project and task rows have a version field. A future API update should include the expected version in the `WHERE` clause, increment it on success, and write its audit event in the same transaction. A zero-row update indicates a stale or missing record. The database tests exercise this conditional update.

Indexes support organization project lists, task status and due-date queries, comment timelines and audit timelines. Query performance should be measured against representative data before adding more indexes.

## Verification

`npm run test:db` runs the schema and seed against an embedded PostgreSQL runtime using PGlite. Tests cover table creation, repeatable seeds, relationship constraints, invalid values and stale updates. Captured output is in `docs/phase-03-test-results.txt`.

The migration command against a standalone PostgreSQL server has not been verified in this environment. Database constraints alone do not implement application authorization.
