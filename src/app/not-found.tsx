import Link from "next/link";

import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center py-16">
      <Container>
        <div className="mx-auto max-w-lg space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            404
          </p>
          <h1 className="font-serif text-3xl font-semibold text-stone-950">
            Page not found
          </h1>
          <p className="text-sm text-stone-600">
            The page you requested does not exist in this foundation build.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center rounded-md bg-stone-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-stone-800"
            >
              Return home
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
