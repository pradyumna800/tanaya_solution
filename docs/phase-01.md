# Assessment 01 — Frontend architecture

## Overview

The WorkSphere dashboard uses Next.js App Router, React 18 and TypeScript. The root page opens the project manager preview. Use the role switcher at the bottom of the sidebar to explore the other previews.

The interface includes workspace navigation, project metrics, a delivery trend, a status breakdown, a searchable project table, a task queue and recent activity. The sidebar collapses on smaller screens. Project details and local draft creation open in dialogs.

## Structure

- `src/app` contains routes, layouts and global styles.
- `src/components/layout` contains the workspace shell.
- `src/components/ui` contains reusable interface elements.
- `src/features/dashboard` contains role views, sample data, charts and dashboard interactions.
- `src/features/projects` contains project types and draft validation.

Server components provide the initial role view. Client components handle search, dialogs, task toggles and chart period selection.

## Run and verify

~~~sh
npm ci
npm run dev
npm test
npm run typecheck
npm run lint
npm run build
~~~

Open http://localhost:3000. Test the project search, select a project, change the trend period and mark a task complete. The owner and manager previews offer a local project draft form.

## Limitations

The dashboard uses synthetic data. Changes last for the current view and do not persist to the API or PostgreSQL. Role previews are public. Protected pages, a connected AI assistant and recorded browser evidence remain outstanding.

Jest and React Testing Library cover dashboard interactions and validation. See `docs/phase-01-test-results.txt` for the captured test run.
