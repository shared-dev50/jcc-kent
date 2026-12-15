import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { getSiteSettings } from "@/lib/homepage-data";
import { VERIFIED_GET_INVOLVED } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Home fellowships and ways to get involved at Jubilee Covenant Ministries in Kent, Washington.",
};

export default async function GetInvolvedPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Community & Fellowship"
        title="Get Involved"
        lead={VERIFIED_GET_INVOLVED.intro}
      />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-6">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                Home Fellowships
              </p>
              <h2 className="font-serif text-3xl font-normal leading-[1.15] tracking-tight text-stone-950 sm:text-4xl">
                Connect in Your Area
              </h2>
              <div className="h-px w-14 bg-stone-300" aria-hidden="true" />
              <p className="text-base leading-[1.85] text-stone-700 sm:text-lg">
                {VERIFIED_GET_INVOLVED.homeFellowshipsText}
              </p>

              <ul className="flex flex-wrap gap-2.5 pt-2">
                {VERIFIED_GET_INVOLVED.homeFellowshipAreas.map((area) => (
                  <li
                    key={area}
                    className="border border-stone-300 bg-[#faf8f5] px-3.5 py-1.5 text-xs font-medium tracking-wide text-stone-800"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 border-t border-stone-200 pt-10 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                Next Steps
              </p>
              <h2 className="font-serif text-3xl font-normal leading-[1.15] tracking-tight text-stone-950 sm:text-4xl">
                Areas of Involvement
              </h2>
              <div className="h-px w-14 bg-stone-300" aria-hidden="true" />

              <ul className="grid gap-3 sm:grid-cols-2">
                {VERIFIED_GET_INVOLVED.involvementOptions.map((option) => (
                  <li
                    key={option}
                    className="border-b border-stone-200 py-2.5 text-sm text-stone-800 sm:text-base"
                  >
                    {option}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                {settings.email ? (
                  <a
                    href={`mailto:${settings.email}?subject=${encodeURIComponent("Get Involved at JCC Kent")}`}
                    className="inline-flex items-center gap-3 bg-stone-950 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-stone-800"
                  >
                    <span>Connect by Email</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                ) : null}
                <Link
                  href="/ministries"
                  className="inline-flex items-center gap-2 border border-stone-300 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 transition-colors hover:border-stone-900"
                >
                  <span>Explore Ministries</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
