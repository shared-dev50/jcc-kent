import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  formatEventDateTime,
  getAllEvents,
  getEventBySlug,
} from "@/lib/site-content";

interface EventDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const events = await getAllEvents();
  return events
    .filter((event) => !event.externalUrl)
    .map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) {
    return { title: "Event Not Found" };
  }
  return {
    title: event.title,
    description: event.summary || `${event.title} at Jubilee Covenant Ministries.`,
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  if (event.externalUrl) {
    redirect(event.externalUrl);
  }

  const formattedDate = formatEventDateTime(event.startDate, event.endDate);
  const hasMetadata = Boolean(formattedDate || event.location);
  const hasContent = Boolean(
    hasMetadata ||
      event.summary ||
      event.registrationUrl ||
      (event.details && event.details.length > 0),
  );

  return (
    <>
      <PageHeader
        eyebrow="Gatherings"
        title={event.title}
        lead={formattedDate ?? undefined}
      >
        <div className="pt-2">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-600 transition-colors hover:text-stone-950"
          >
            <span aria-hidden="true">&larr;</span>
            <span>All Events</span>
          </Link>
        </div>
      </PageHeader>

      <section className="bg-white py-20 sm:py-28">
        <Container>
          {hasContent ? (
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="space-y-6 lg:col-span-6">
                {hasMetadata ? (
                  <dl className="divide-y divide-stone-200 border-y border-stone-200">
                    {formattedDate ? (
                      <div className="py-4">
                        <dt className="text-xs font-medium uppercase tracking-[0.16em] text-[#8c6a3f]">
                          Date &amp; Time
                        </dt>
                        <dd className="mt-1 text-base text-stone-900">
                          {formattedDate}
                        </dd>
                      </div>
                    ) : null}
                    {event.location ? (
                      <div className="py-4">
                        <dt className="text-xs font-medium uppercase tracking-[0.16em] text-[#8c6a3f]">
                          Location
                        </dt>
                        <dd className="mt-1 text-base text-stone-900">
                          {event.location}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                ) : null}

                {event.summary ? (
                  <p className="text-lg leading-[1.85] text-stone-800 sm:text-xl">
                    {event.summary}
                  </p>
                ) : null}

                {event.details?.map((paragraph, index) => (
                  <p
                    key={`event-detail-${index}`}
                    className="text-base leading-[1.85] text-stone-700"
                  >
                    {paragraph}
                  </p>
                ))}

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  {event.registrationUrl ? (
                    <a
                      href={event.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 border border-stone-300 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 transition-colors hover:border-stone-900"
                    >
                      <span>Registration &amp; Info</span>
                      <span aria-hidden="true">&rarr;</span>
                    </a>
                  ) : null}
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 bg-stone-950 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#8c6a3f]"
                  >
                    <span>Contact Church Office</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>

              {event.image ? (
                <div className="lg:col-span-6">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                    <Image
                      src={event.image.url}
                      alt={event.image.alt}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className={`object-cover ${event.imagePosition ?? "object-center"}`}
                    />
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-10">
              {event.image ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  <Image
                    src={event.image.url}
                    alt={event.image.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 768px"
                    className={`object-cover ${event.imagePosition ?? "object-center"}`}
                  />
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/events"
                  className="inline-flex items-center gap-3 bg-stone-950 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#8c6a3f]"
                >
                  <span>Back to Events</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
