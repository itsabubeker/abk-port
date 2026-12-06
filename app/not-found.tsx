import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="min-h-dvh w-full flex items-center justify-center px-4 pt-16">
      <div className="flex flex-col items-center text-center max-w-xl">
        <header className="flex flex-col items-center font-heading font-black">
          <p className="text-8xl sm:text-9xl bg-linear-to-b from-foreground/35 to-transparent text-transparent bg-clip-text">
            404
          </p>
          <h1 className="-mt-6 sm:-mt-8 text-4xl sm:text-5xl text-primary">
            Page not found
          </h1>
        </header>

        <p className="mt-6 text-muted-foreground text-balance">
          This page doesn&apos;t exist or was moved. Try one of these instead.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild className="rounded-xs gap-2">
            <Link href="/">
              <ArrowLeft />
              Back home
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-xs gap-2">
            <Link href="/projects">
              See projects
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <Link
          href="/#contact"
          className="mt-6 text-sm text-muted-foreground hover:text-primary underline-offset-4 hover:underline transition-colors"
        >
          Or get in touch
        </Link>
      </div>
    </section>
  );
}
