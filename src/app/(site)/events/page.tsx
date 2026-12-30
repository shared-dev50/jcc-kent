import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { formatEventDateTime, getAllEvents } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Explore the annual church gatherings and events at Jubilee Covenant Ministries in Kent, Washington.",
};

export default async function EventsPage() {
  const events = await getAllEvents();

  return (
    <>
      <PageHeader eyebrow="Gatherings" title="Events" />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                Annual Gatherings
              </p>
              <h2 className="font-serif text-3xl font-normal tracking-tight text-stone-950 sm:text-4xl">
                Our Events
              </h2>
            </div>
            <p className="font-mono text-xs tracking-[0.18em] text-stone-500">
              {events.length} Events
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event, index) => {
              const cardInner = (
                <>
                  {event.image ? (
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                      <Image
                        src={event.image.url}
                        alt={event.image.alt}
                        fill
                        loading={index < 3 ? "eager" : "lazy"}
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className={`object-cover ${event.imagePosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                      />
                    </div>
                  ) : null}

                  <div className="mt-6 flex flex-1 flex-col">
                    {formatEventDateTime(event.startDate, event.endDate) ? (
                      <p className="mb-1 text-xs font-medium uppercase tracking-[0.14em] text-[#8c6a3f]">
                        {formatEventDateTime(event.startDate, event.endDate)}
                      </p>
                    ) : null}

                    <h3 className="font-serif text-2xl font-normal tracking-tight text-stone-950 transition-colors duration-300 group-hover:text-[#8c6a3f]">
                      {event.title}
                    </h3>

                    {event.location ? (
                      <p className="mt-1 text-sm text-stone-600">
                        {event.location}
                      </p>
                    ) : null}

                    {event.summary ? (
                      <>
                        <p className="mt-3 text-sm leading-[1.8] text-stone-700">
                          {event.summary}
                        </p>
                        <div className="mt-auto pt-5">
                          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 underline decoration-stone-400 underline-offset-4 transition-colors duration-300 group-hover:text-[#8c6a3f] group-hover:decoration-[#8c6a3f]">
                            <span>
                              {event.externalUrl
                                ? "Visit Event Website"
                                : "Read More"}
                            </span>
                            <span aria-hidden="true">&rarr;</span>
                          </span>
                        </div>
                      </>
                    ) : null}
                  </div>
                </>
              );

              const linkClass =
                "group flex w-full flex-col border-b border-stone-200 pb-8 transition-colors duration-300 hover:border-[#8c6a3f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900";

              return (
                <article key={event.id} className="flex">
                  {event.externalUrl ? (
                    <a
                      href={event.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {cardInner}
                    </a>
                  ) : (
                    <Link href={`/events/${event.slug}`} className={linkClass}>
                      {cardInner}
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
