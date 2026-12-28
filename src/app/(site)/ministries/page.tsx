import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { getAllMinistries } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Ministries",
  description:
    "Explore the ministries of Jubilee Covenant Ministries in Kent, Washington.",
};

export default async function MinistriesPage() {
  const ministries = await getAllMinistries();
  const detailedMinistries = ministries.filter((m) => m.hasDetailPage);
  const titleOnlyMinistries = ministries.filter((m) => !m.hasDetailPage);

  return (
    <>
      <PageHeader
        eyebrow="Church Life"
        title="Ministries"
        lead="We invite you to experience the warmth, community, and transformative love of Christ at Jubilee Covenant Ministries."
      />

      {detailedMinistries.length > 0 ? (
        <section className="bg-white py-20 sm:py-28">
          <Container>
            <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {detailedMinistries.map((ministry, index) => (
                <article key={ministry.id} className="group flex flex-col">
                  <Link
                    href={`/ministries/${ministry.slug}`}
                    className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                      <Image
                        src={ministry.image.url}
                        alt={ministry.image.alt}
                        fill
                        loading={index < 3 ? "eager" : "lazy"}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </div>
                  </Link>

                  <div className="mt-6 flex flex-1 flex-col">
                    {ministry.leaders ? (
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8c6a3f]">
                        {ministry.leaders}
                      </p>
                    ) : null}
                    <h2 className="mt-1 font-serif text-2xl font-normal tracking-tight text-stone-950">
                      <Link
                        href={`/ministries/${ministry.slug}`}
                        className="transition-colors hover:text-[#8c6a3f]"
                      >
                        {ministry.title}
                      </Link>
                    </h2>
                    {ministry.summary ? (
                      <p className="mt-3 text-sm leading-[1.8] text-stone-700">
                        {ministry.summary}
                      </p>
                    ) : null}
                    <div className="mt-5 pt-2">
                      <Link
                        href={`/ministries/${ministry.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 underline decoration-stone-400 underline-offset-4 transition-colors hover:decoration-stone-950"
                      >
                        <span>Read more</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {titleOnlyMinistries.length > 0 ? (
        <section className="border-t border-stone-200/80 bg-[#f6f3ee] py-20 sm:py-24">
          <Container>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                More Ministries
              </p>
              <h2 className="font-serif text-3xl font-normal tracking-tight text-stone-950 sm:text-4xl">
                Serving Across Our Church Family
              </h2>
            </div>

            <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {titleOnlyMinistries.map((ministry) => (
                <article key={ministry.id} className="flex flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-200">
                    <Image
                      src={ministry.image.url}
                      alt={ministry.image.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 20vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-normal tracking-tight text-stone-950">
                    {ministry.title}
                  </h3>
                  {ministry.summary ? (
                    <p className="mt-2 text-xs leading-[1.7] text-stone-700">
                      {ministry.summary}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>

            <div className="mt-14 border-t border-stone-300/70 pt-8">
              <Link
                href="/get-involved"
                className="inline-flex items-center gap-3 bg-stone-950 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-stone-800"
              >
                <span>Get Involved</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
