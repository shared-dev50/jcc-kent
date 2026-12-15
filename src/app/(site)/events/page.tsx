import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { getSiteSettings } from "@/lib/homepage-data";
import { getUpcomingEvents } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming events at Jubilee Covenant Ministries in Kent, Washington.",
};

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
  const [events, settings] = await Promise.all([
    getUpcomingEvents(),
    getSiteSettings(),
  ]);

  return (
    <>
      <PageHeader eyebrow="Gatherings" title="Events" />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          {events.length > 0 ? (
            <div className="divide-y divide-stone-200 border-y border-stone-200">
              {events.map((event) => (
                <article
                  key={event.id}
                  className="grid gap-8 py-10 lg:grid-cols-12 lg:items-center"
                >
                  {event.image ? (
                    <div className="lg:col-span-4">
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
                    </div>
                  ) : null}

                  <div
                    className={
                      event.image
                        ? "space-y-3 lg:col-span-8"
                        : "space-y-3 lg:col-span-12"
                    }
                  >
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8c6a3f]">
                      {formatEventDate(event.startDate)}
                    </p>
                    <h2 className="font-serif text-3xl font-normal tracking-tight text-stone-950">
                      {event.title}
                    </h2>
                    {event.location ? (
                      <p className="text-sm text-stone-600">{event.location}</p>
                    ) : null}
                    {event.summary ? (
                      <p className="max-w-2xl text-base leading-[1.8] text-stone-700">
                        {event.summary}
                      </p>
                    ) : null}
                    {event.registrationUrl ? (
                      <div className="pt-2">
                        <a
                          href={event.registrationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 underline decoration-stone-400 underline-offset-4 transition-colors hover:decoration-stone-950"
                        >
                          <span>Event Details</span>
                          <span aria-hidden="true">&rarr;</span>
                        </a>
                      </div>
                    ) : null}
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
