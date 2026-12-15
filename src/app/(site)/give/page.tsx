import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { getSiteSettings } from "@/lib/homepage-data";

export const metadata: Metadata = {
  title: "Give",
  description:
    "Giving information for Jubilee Covenant Ministries in Kent, Washington.",
};

export default async function GivePage() {
  const settings = await getSiteSettings();
  const hasVerifiedGivingUrl = Boolean(
    settings.givingUrl && /^https?:\/\//.test(settings.givingUrl),
  );

  return (
    <>
      <PageHeader eyebrow="Generosity" title="Give" />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl space-y-6">
            {hasVerifiedGivingUrl && settings.givingUrl ? (
              <>
                <h2 className="font-serif text-3xl font-normal tracking-tight text-stone-950">
                  Online Giving
                </h2>
                <p className="text-base leading-[1.85] text-stone-700">
                  Continue to the church&apos;s designated giving platform below.
                </p>
                <div className="pt-2">
                  <a
                    href={settings.givingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-stone-950 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-stone-800"
                  >
                    <span>Continue to Giving</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </>
            ) : (
              <>
                <h2 className="font-serif text-3xl font-normal tracking-tight text-stone-950">
                  Giving Information
                </h2>
                <p className="text-base leading-[1.85] text-stone-700">
                  Online giving details are not yet published on this website.
                  Please reach out directly to the church office for current
                  giving instructions.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 bg-stone-950 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-stone-800"
                  >
                    <span>Contact Us</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                  {settings.email ? (
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-sm text-stone-700 underline decoration-stone-400 underline-offset-4 transition-colors hover:text-stone-950 hover:decoration-stone-950"
                    >
                      {settings.email}
                    </a>
                  ) : null}
                </div>
              </>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
