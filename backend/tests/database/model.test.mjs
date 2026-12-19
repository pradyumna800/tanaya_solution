import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

const db = new PGlite();
const organization = "10000000-0000-4000-8000-000000000001";
const otherOrganization = "10000000-0000-4000-8000-000000000002";
const project = "30000000-0000-4000-8000-000000000001";
const task = "50000000-0000-4000-8000-000000000001";

before(async () => {
  await db.exec(await readFile(new URL("../../database/migrations/001_initial.sql", import.meta.url), "utf8"));
  await db.exec(await readFile(new URL("../../database/seeds/demo.sql", import.meta.url), "utf8"));
});

after(async () => db.close());

test("migration creates the domain tables", async () => {
  const result = await db.query("SELECT tablename FROM pg_tables WHERE schemaname = 'public'");
  const names = result.rows.map((row) => row.tablename);
  for (const name of ["organizations", "users", "memberships", "teams", "team_members",
    "invitations", "projects", "milestones", "tasks", "comments", "attachments", "audit_events"]) {
    assert.ok(names.includes(name), name);
  }
});

test("demo seed can be repeated", async () => {
  await db.exec(await readFile(new URL("../../database/seeds/demo.sql", import.meta.url), "utf8"));
  const result = await db.query("SELECT count(*)::int AS count FROM projects");
  assert.equal(result.rows[0].count, 1);
});

test("task project and organization must agree", async () => {
  await assert.rejects(db.query(
    "INSERT INTO tasks (organization_id, project_id, title) VALUES ($1, $2, $3)",
    [otherOrganization, project, "Invalid relationship"],
  ), /foreign key/i);
});

test("assignee must be a member of the task organization", async () => {
  await assert.rejects(db.query(
    "INSERT INTO projects (organization_id, name, manager_id) VALUES ($1, $2, $3)",
    [otherOrganization, "Invalid manager", "20000000-0000-4000-8000-000000000001"],
  ), /foreign key/i);
});

test("status and version constraints reject invalid values", async () => {
  await assert.rejects(db.query("UPDATE tasks SET status = 'unknown' WHERE id = $1", [task]), /check constraint/i);
  await assert.rejects(db.query("UPDATE tasks SET version = 0 WHERE id = $1", [task]), /check constraint/i);
});

test("conditional version updates detect stale writes", async () => {
  const sql = "UPDATE tasks SET title = $1, version = version + 1, updated_at = now() WHERE id = $2 AND version = $3 RETURNING version";
  const first = await db.query(sql, ["First edit", task, 1]);
  const stale = await db.query(sql, ["Stale edit", task, 1]);
  assert.equal(first.rows[0].version, 2);
  assert.equal(stale.rows.length, 0);
});
