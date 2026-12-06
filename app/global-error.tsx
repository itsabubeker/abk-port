"use client";

import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-background text-foreground">
        <main className="min-h-dvh flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl sm:text-5xl font-black text-primary">
            Something went wrong
          </h1>
          <p className="mt-4 text-muted-foreground">
            The site failed to load. Please try again.
          </p>
          <div className="mt-8 flex gap-4">
            <button
              onClick={reset}
              className="h-9 px-4 rounded-xs bg-primary text-primary-foreground text-sm font-medium cursor-pointer"
            >
              Try again
            </button>
            <a
              href="/"
              className="h-9 px-4 inline-flex items-center rounded-xs border text-sm font-medium"
            >
              Back home
            </a>
          </div>
          {error.digest && (
            <p className="mt-6 font-mono text-xs text-muted-foreground">
              Error ID: {error.digest}
            </p>
          )}
        </main>
      </body>
    </html>
  );
}
