"use client";

import { useState, type FormEvent } from "react";
import { validateProjectName } from "./draft";

export function ProjectDraftForm({
  existingNames,
  onAdd,
}: {
  existingNames: string[];
  onAdd: (name: string) => void;
}) {
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const problem = validateProjectName(name, existingNames);
    setError(problem);
    if (problem) return;
    onAdd(name.trim());
    setName("");
    setMessage("Project draft added to this preview.");
  }

  return (
    <form className="draft-form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="draft-name">New project name</label>
        <input
          id="draft-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "draft-error" : undefined}
        />
        {error && (
          <span id="draft-error" role="alert" className="error">
            {error}
          </span>
        )}
      </div>
      <button type="submit">Add draft</button>
      <p role="status">{message}</p>
    </form>
  );
}
