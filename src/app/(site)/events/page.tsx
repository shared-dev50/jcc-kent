import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getSiteSettings } from "@/lib/homepage-data";
import { getDemoEventFixture, getUpcomingEvents } from "@/lib/site-content";

export async function generateMetadata(): Promise<Metadata> {
  const liveEvents = await getUpcomingEvents();
  if (liveEvents.length === 0) {
    return {
      title: "Events (Demonstration Preview)",
      description:
        "DEMONSTRATION EVENT — SAMPLE CONTENT - NOT A REAL CHURCH EVENT. Preview of the Jubilee Covenant Ministries Events experience.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }
  return {
    title: "Events",
    description:
      "Upcoming events at Jubilee Covenant Ministries in Kent, Washington.",
  };
}

function formatEventDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(parsed);
}

export default async function EventsPage() {
  const [liveEvents, settings] = await Promise.all([
    getUpcomingEvents(),
    getSiteSettings(),
  ]);

  const demoEvent = liveEvents.length === 0 ? getDemoEventFixture() : null;
  const events = liveEvents.length > 0 ? liveEvents : demoEvent ? [demoEvent] : [];

  return (
    <>
      <PageHeader eyebrow="Gatherings" title="Events" />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          {demoEvent ? (
            <div className="mb-10 border border-amber-200 bg-amber-50/70 p-5 text-sm leading-relaxed text-amber-950">
              <p className="font-semibold uppercase tracking-[0.08em]">
                DEMONSTRATION EVENT &middot; SAMPLE CONTENT - NOT A REAL CHURCH EVENT
              </p>
              <p className="mt-1">
                This fictional preview fixture demonstrates the Events listing
                and detail experience while no real events are published in
                Sanity CMS. Registration and ticketing are disabled.
              </p>
            </div>
          ) : null}

          {events.length > 0 ? (
            <div className="divide-y divide-stone-200 border-y border-stone-200">
              {events.map((event) => (
                <article
                  key={event.id}
                  className="grid gap-8 py-10 lg:grid-cols-12 lg:items-center"
                >
                  {event.image ? (
                    <div className="lg:col-span-4">
                      <Link
                        href={`/events/${event.slug}`}
                        className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                          <Image
                            src={event.image.url}
                            alt={event.image.alt}
                            fill
                            loading="lazy"
                            sizes="(max-width: 1024px) 100vw, 33vw"
                            className="object-cover object-center"
                          />
                        </div>
                      </Link>
                    </div>
                  ) : null}

                  <div
                    className={
                      event.image
                        ? "space-y-3 lg:col-span-8"
                        : "space-y-3 lg:col-span-12"
                    }
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8c6a3f]">
                        {formatEventDate(event.startDate)}
                      </p>
                      {event.isDemoPreview ? (
                        <>
                          <StatusBadge
                            label="DEMONSTRATION EVENT"
                            tone="pending"
                          />
                          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-amber-900">
                            SAMPLE CONTENT - NOT A REAL CHURCH EVENT
                          </span>
                        </>
                      ) : null}
                    </div>
                    <h2 className="font-serif text-3xl font-normal tracking-tight text-stone-950">
                      <Link
                        href={`/events/${event.slug}`}
                        className="transition-colors hover:text-[#8c6a3f]"
                      >
                        {event.title}
                      </Link>
                    </h2>
                    {event.location ? (
                      <p className="text-sm text-stone-600">{event.location}</p>
                    ) : null}
                    {event.summary ? (
                      <p className="max-w-2xl text-base leading-[1.8] text-stone-700">
                        {event.summary}
                      </p>
                    ) : null}
                    <div className="flex flex-wrap items-center gap-6 pt-2">
                      <Link
                        href={`/events/${event.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 underline decoration-stone-400 underline-offset-4 transition-colors hover:decoration-stone-950"
                      >
                        <span>
                          {event.isDemoPreview
                            ? "View Sample Detail Layout"
                            : "View Event Details"}
                        </span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                      {!event.isDemoPreview && event.registrationUrl ? (
                        <a
                          href={event.registrationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-700 underline decoration-stone-400 underline-offset-4 transition-colors hover:text-stone-950 hover:decoration-stone-950"
                        >
                          <span>Registration Info</span>
                          <span aria-hidden="true">&rarr;</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl space-y-6">
              <h2 className="font-serif text-3xl font-normal tracking-tight text-stone-950">
                Upcoming Event Listings
              </h2>
              <p className="text-base leading-[1.85] text-stone-700">
                Confirmed upcoming event information is not currently available
                on this page. Please contact the church directly for current
                announcements and gathering details.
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
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
