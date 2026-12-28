import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { getSiteSettings } from "@/lib/homepage-data";
import { VERIFIED_PRAYER_CONTENT } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Prayer",
  description:
    "Intercessory Ministry and prayer at Jubilee Covenant Ministries in Kent, Washington.",
};

export default async function PrayerPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Intercessory Ministry"
        title="Prayer"
        lead={VERIFIED_PRAYER_CONTENT.lead}
      />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-8 lg:col-span-6">
              <p className="text-base leading-[1.9] text-stone-700 sm:text-lg">
                {VERIFIED_PRAYER_CONTENT.body}
              </p>

              <div className="space-y-4 border-t border-stone-200 pt-8">
                <h2 className="font-serif text-2xl font-normal text-stone-950">
                  Prayer Request
                </h2>
                {settings.email ? (
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <a
                      href={`mailto:${settings.email}?subject=${encodeURIComponent("Prayer Request")}`}
                      className="inline-flex items-center gap-3 bg-stone-950 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-stone-800"
                    >
                      <span>Email a Prayer Request</span>
                      <span aria-hidden="true">&rarr;</span>
                    </a>
                    <span className="text-sm text-stone-600">
                      {settings.email}
                    </span>
                  </div>
                ) : null}
              </div>

              <div className="flex flex-wrap gap-6 border-t border-stone-200 pt-8 text-xs font-medium uppercase tracking-[0.16em] text-stone-700">
                <Link
                  href="/ministries/intercessory-ministry"
                  className="underline decoration-stone-400 underline-offset-4 transition-colors hover:text-stone-950 hover:decoration-stone-950"
                >
                  Intercessory Ministry
                </Link>
                <Link
                  href="/contact"
                  className="underline decoration-stone-400 underline-offset-4 transition-colors hover:text-stone-950 hover:decoration-stone-950"
                >
                  Contact
                </Link>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                <Image
                  src={VERIFIED_PRAYER_CONTENT.primaryImage.url}
                  alt={VERIFIED_PRAYER_CONTENT.primaryImage.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                <Image
                  src={VERIFIED_PRAYER_CONTENT.secondaryImage.url}
                  alt={VERIFIED_PRAYER_CONTENT.secondaryImage.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
