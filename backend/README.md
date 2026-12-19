# WorkSphere API

Assessment 02 starts with a standalone Express and TypeScript API. It uses an in-memory repository for local demonstrations. Data resets when the process restarts.

## Setup

From this directory, using Node.js 20 or 22

~~~sh
npm ci
npm run dev
~~~

The default port is 4000. Set the `PORT` environment variable to override it. The example environment file documents the setting and is not loaded automatically.

~~~sh
npm run typecheck
npm test
npm run build
npm start
~~~

## Structure

~~~text
backend/
  src/
    app.ts                         Express application
    server.ts                      HTTP listener
    config.ts                      Runtime configuration
    routes.ts                      Versioned route registration
    modules/                      Domain schemas by feature
      organizations/schema.ts
      projects/schema.ts
      tasks/schema.ts
      activity/schema.ts
      shared/schema.ts
    controllers/resource-controller.ts
    services/resource-service.ts   Application operations
    repositories/memory-repository.ts
    middleware/errors.ts           HTTP error responses
    app.test.ts                    Jest and Supertest API tests
  jest.config.js
  package.json
  tsconfig.json
~~~

Routes delegate to controllers, services and repositories. The reusable resource controller provides list, detail, creation, update and deletion endpoints. Activity is read-only and records changes.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | /health | Process health |
| GET, POST | /api/v1/organizations | List or create organizations |
| GET, POST | /api/v1/invitations | List or create invitation records |
| GET, POST | /api/v1/teams | List or create teams |
| GET, POST | /api/v1/projects | List or create projects |
| GET, POST | /api/v1/milestones | List or create milestones |
| GET, POST | /api/v1/tasks | List or create tasks |
| GET, POST | /api/v1/comments | List or create comments |
| GET | /api/v1/activity | List creation events |

GET on a resource path followed by `/{id}` returns a single record. PATCH and DELETE on the same path update and remove records. Activity supports GET only.

List endpoints accept `page`, `limit` (1–100), `search`, `status`, `organizationId`, `projectId` and `taskId`. Responses contain `data` and pagination `meta`. References must exist. Deleting a referenced record returns HTTP 409.

For example, create an organization with this JSON body at `POST /api/v1/organizations`

~~~json
{"name":"Example Studio"}
~~~

Use its returned ID as `organizationId` when creating a project. Use the project ID as `projectId` for milestones and tasks. Comments take a `taskId` and `body`.

## Scope and verification

Jest and Supertest cover health, creation, activity, invalid input, malformed JSON and missing records. The build compiles TypeScript into `dist/`.

This is a local implementation using in-memory storage. It does not persist data, deliver invitations, or enforce user permissions and tenant boundaries. It is not ready for deployment. The frontend still uses its own sample data. Activity records contain change metadata and do not preserve full record snapshots.

The captured Jest run is in `../docs/phase-02-test-results.txt`. Example requests are in `requests.http`.

## PostgreSQL model

See [Assessment 03](../docs/phase-03.md) for migrations, seed data, database tests and the ER diagram. The running API still uses in-memory repositories.
