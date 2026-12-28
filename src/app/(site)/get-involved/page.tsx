import type { Metadata } from "next";
import Link from "next/link";

import { GetInvolvedForm } from "@/components/forms/GetInvolvedForm";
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
            <div className="space-y-6 lg:col-span-5">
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

              <div className="pt-4">
                <Link
                  href="/ministries"
                  className="inline-flex items-center gap-2 border border-stone-300 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 transition-colors hover:border-stone-900"
                >
                  <span>Explore Ministries</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <GetInvolvedForm
                involvementOptions={VERIFIED_GET_INVOLVED.involvementOptions}
                contactEmail={settings.email}
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
