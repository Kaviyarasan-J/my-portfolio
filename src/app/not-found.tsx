import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 text-center text-ink">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
        404 / Not Found
      </p>
      <h1 className="mt-4 font-serif text-5xl tracking-tight sm:text-6xl">
        Page not found<span className="text-accent">.</span>
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The page you’re looking for doesn’t exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm text-ink transition-colors hover:border-border-strong hover:bg-surface"
      >
        Return home
      </Link>
    </main>
  );
}
