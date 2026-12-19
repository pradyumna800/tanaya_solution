import Link from "next/link";

export default function NotFound() {
  return (
    <main className="landing">
      <h1>Workspace not found</h1>
      <p>Choose an available workspace preview.</p>
      <Link href="/">Return to home</Link>
    </main>
  );
}
