"use client";

import { useEffect } from "react";

import { Container } from "@/components/layout/Container";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center py-16">
      <Container>
        <div className="mx-auto max-w-lg rounded-xl border border-stone-200 bg-white p-8">
          <h1 className="font-serif text-2xl font-semibold text-stone-950">
            Something went wrong
          </h1>
          <p className="mt-3 text-sm text-stone-600">
            An unexpected error occurred while rendering this page.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-6 rounded-md bg-stone-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-stone-800"
          >
            Try again
          </button>
        </div>
      </Container>
    </main>
  );
}
