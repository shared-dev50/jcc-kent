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

const MINISTRY_CARD_SUMMARIES: Record<string, string> = {
  "womens-ministry":
    "Empowering women through fellowship, Bible studies, mentorship, workshops, and outreach to embrace their God-given potential and grow in faith.",
  "jcc-kidz-church":
    "Helping children grow in faith through Bible lessons, fun activities and a personal relationship with God.",
  "jcc-teens-ministry":
    "Guiding youth and young adults on their faith journeys through engaging events, workshops, and a supportive peer community.",
  "intercessory-ministry":
    "Devoted to ceaseless prayer, interceding for our church, community, and the world while strengthening personal and collective prayer lives.",
  "praise-worship-ministry":
    "Leading vibrant worship and joyous praise through music and song, creating an atmosphere to encounter God’s love and grace.",
};

function getCardSummary(slug: string, rawDescription?: string): string | undefined {
  const normalized = rawDescription?.trim();
  if (!normalized) {
    return undefined;
  }
  if (MINISTRY_CARD_SUMMARIES[slug]) {
    return MINISTRY_CARD_SUMMARIES[slug];
  }
  const words = normalized.split(/\s+/);
  if (words.length <= 22) {
    return normalized;
  }
  return `${words.slice(0, 22).join(" ")}…`;
}

export default async function MinistriesPage() {
  const ministries = await getAllMinistries();

  return (
    <>
      <PageHeader
        eyebrow="Church Life"
        title="Ministries"
        lead="We invite you to experience the warmth, community, and transformative love of Christ at Jubilee Covenant Ministries."
      />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                Ministry Directory
              </p>
              <h2 className="font-serif text-3xl font-normal tracking-tight text-stone-950 sm:text-4xl">
                Serving Across Our Church Family
              </h2>
            </div>
            <p className="font-mono text-xs tracking-[0.18em] text-stone-500">
              {ministries.length} Ministries
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {ministries.map((ministry, index) => {
              const description = getCardSummary(
                ministry.slug,
                ministry.summary || ministry.paragraphs[0],
              );
              return (
                <article key={ministry.id} className="flex">
                  <Link
                    href={`/ministries/${ministry.slug}`}
                    className="group flex w-full flex-col border-b border-stone-200 pb-8 transition-colors duration-300 hover:border-[#8c6a3f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                      <Image
                        src={ministry.image.url}
                        alt={ministry.image.alt}
                        fill
                        loading={index < 3 ? "eager" : "lazy"}
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </div>

                    <div className="mt-6 flex flex-1 flex-col">
                      {ministry.leaders ? (
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8c6a3f]">
                          {ministry.leaders}
                        </p>
                      ) : null}

                      <h3 className="mt-1 font-serif text-2xl font-normal tracking-tight text-stone-950 transition-colors duration-300 group-hover:text-[#8c6a3f]">
                        {ministry.title}
                      </h3>

                      {description ? (
                        <>
                          <p className="mt-3 text-sm leading-[1.8] text-stone-700">
                            {description}
                          </p>
                          <div className="mt-auto pt-5">
                            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 underline decoration-stone-400 underline-offset-4 transition-colors duration-300 group-hover:text-[#8c6a3f] group-hover:decoration-[#8c6a3f]">
                              <span>Read More</span>
                              <span aria-hidden="true">&rarr;</span>
                            </span>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mt-16 pt-4">
            <Link
              href="/get-involved"
              className="inline-flex items-center gap-3 bg-stone-950 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#8c6a3f]"
            >
              <span>Get Involved</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
