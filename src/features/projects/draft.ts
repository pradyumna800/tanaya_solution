export function validateProjectName(value: string, existingNames: string[]): string | null {
  const name = value.trim();
  if (!name) return "Enter a project name.";
  if (name.length > 80) return "Use 80 characters or fewer.";
  if (existingNames.some((item) => item.toLowerCase() === name.toLowerCase())) {
    return "A project with this name already exists.";
  }
  return null;
}
