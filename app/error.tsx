"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="min-h-dvh w-full flex items-center justify-center px-4 pt-16">
      <div className="flex flex-col items-center text-center max-w-xl">
        <header className="flex flex-col items-center font-heading font-black">
          <p className="text-8xl sm:text-9xl bg-linear-to-b from-foreground/35 to-transparent text-transparent bg-clip-text">
            500
          </p>
          <h1 className="-mt-6 sm:-mt-8 text-4xl sm:text-5xl text-primary">
            Something broke
          </h1>
        </header>

        <p className="mt-6 text-muted-foreground text-balance">
          This page hit an error while loading. Try again, or head back home.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button onClick={reset} className="rounded-xs gap-2">
            <RotateCw />
            Try again
          </Button>
          <Button asChild variant="outline" className="rounded-xs gap-2">
            <Link href="/">
              <ArrowLeft />
              Back home
            </Link>
          </Button>
        </div>

        {error.digest && (
          <p className="mt-6 font-mono text-xs text-muted-foreground/70">
            Error ID: {error.digest}
          </p>
        )}
      </div>
    </section>
  );
}
