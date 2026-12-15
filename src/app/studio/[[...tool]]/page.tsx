import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getMissingSanityEnvVars, isSanityConfigured } from "@/sanity/env";

import { Studio } from "./Studio";

export const dynamic = "force-dynamic";

export default function StudioPage() {
  if (isSanityConfigured) {
    return <Studio />;
  }

  const missingEnvVars = getMissingSanityEnvVars();

  return (
    <main className="flex min-h-screen items-center bg-stone-50 py-16">
      <Container>
        <div className="mx-auto max-w-2xl rounded-xl border border-stone-200 bg-white p-8 shadow-xs">
          <StatusBadge label="Sanity Configuration Required" tone="pending" />
          <h1 className="mt-4 font-serif text-3xl font-semibold text-stone-950">
            Sanity Studio is not yet connected
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            The embedded Sanity Studio route (<code>/studio</code>) is installed and
            ready, but no valid Sanity project credentials are set in your environment.
          </p>

          <div className="mt-6 rounded-lg border border-stone-200 bg-stone-50 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Missing Environment Variables
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 font-mono text-xs text-stone-800">
              {missingEnvVars.map((envVar) => (
                <li key={envVar}>{envVar}</li>
              ))}
            </ul>
          </div>

          <ol className="mt-6 list-decimal space-y-2 pl-5 text-sm text-stone-700">
            <li>
              Create or select a project in the Sanity Management Console (
              <span className="font-mono text-xs">sanity.io/manage</span>).
            </li>
            <li>
              Copy <code className="rounded bg-stone-100 px-1 py-0.5 text-xs">.env.example</code>{" "}
              to <code className="rounded bg-stone-100 px-1 py-0.5 text-xs">.env.local</code>{" "}
              and set <code className="rounded bg-stone-100 px-1 py-0.5 text-xs">NEXT_PUBLIC_SANITY_PROJECT_ID</code>{" "}
              and <code className="rounded bg-stone-100 px-1 py-0.5 text-xs">NEXT_PUBLIC_SANITY_DATASET</code>.
            </li>
            <li>
              Add <code className="rounded bg-stone-100 px-1 py-0.5 text-xs">http://localhost:3000</code>{" "}
              (and your future Vercel domain) as a CORS origin with credentials allowed
              in your Sanity project API settings.
            </li>
            <li>Restart the Next.js development server and reload this page.</li>
          </ol>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center rounded-md border border-stone-300 px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-50"
            >
              Back to Foundation Home
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
