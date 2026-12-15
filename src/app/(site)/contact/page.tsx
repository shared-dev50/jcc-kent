import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { getSiteSettings } from "@/lib/homepage-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Jubilee Covenant Ministries in Kent, Washington and find our church locations.",
};

function googleMapsDirectionsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Connect"
        title="Contact"
        lead={settings.footerBlurb}
      />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-8 lg:col-span-7">
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                  Locations
                </p>
                <h2 className="font-serif text-3xl font-normal tracking-tight text-stone-950 sm:text-4xl">
                  Kent, Washington
                </h2>
              </div>

              <div className="divide-y divide-stone-200 border-y border-stone-200">
                {settings.addresses.map((address, index) => (
                  <div
                    key={address}
                    className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#8c6a3f]">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <p className="mt-1 text-base text-stone-900 sm:text-lg">
                        {address}
                      </p>
                    </div>
                    <a
                      href={googleMapsDirectionsUrl(address)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-800 underline decoration-stone-400 underline-offset-4 transition-colors hover:text-stone-950 hover:decoration-stone-950"
                    >
                      <span>Directions</span>
                      <span aria-hidden="true">&rarr;</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8 border-t border-stone-200 pt-10 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                  Email
                </p>
                <h2 className="font-serif text-3xl font-normal tracking-tight text-stone-950">
                  Reach Our Team
                </h2>
              </div>

              {settings.email ? (
                <div className="space-y-5">
                  <p className="text-base text-stone-700">
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-lg font-medium text-stone-950 underline decoration-stone-400 underline-offset-4 transition-colors hover:decoration-stone-950"
                    >
                      {settings.email}
                    </a>
                  </p>
                  <a
                    href={`mailto:${settings.email}`}
                    className="inline-flex items-center gap-3 bg-stone-950 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-stone-800"
                  >
                    <span>Send an Email</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              ) : null}

              <div className="space-y-3 border-t border-stone-200 pt-8">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                  Worship With Us
                </p>
                <p className="text-base text-stone-700">Join us every Sunday</p>
              </div>

              <div className="flex flex-wrap gap-6 border-t border-stone-200 pt-8 text-xs font-medium uppercase tracking-[0.16em] text-stone-700">
                <Link
                  href="/prayer"
                  className="underline decoration-stone-400 underline-offset-4 transition-colors hover:text-stone-950 hover:decoration-stone-950"
                >
                  Prayer
                </Link>
                <Link
                  href="/get-involved"
                  className="underline decoration-stone-400 underline-offset-4 transition-colors hover:text-stone-950 hover:decoration-stone-950"
                >
                  Get Involved
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
