import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getEventBySlug } from "@/lib/site-content";

interface EventDetailPageProps {
  params: Promise<{ slug: string }>;
}

function formatEventDate(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(parsed);
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) {
    return { title: "Event Not Found" };
  }
  if (event.isDemoPreview) {
    return {
      title: `DEMONSTRATION EVENT: ${event.title}`,
      description: `SAMPLE CONTENT - NOT A REAL CHURCH EVENT. ${event.summary ?? ""}`.trim(),
      robots: {
        index: false,
        follow: false,
      },
    };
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

  return (
    <>
      <PageHeader
        eyebrow={event.isDemoPreview ? "DEMONSTRATION EVENT" : "Event Details"}
        title={event.title}
        lead={formatEventDate(event.startDate)}
      >
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-600 transition-colors hover:text-stone-950"
          >
            <span aria-hidden="true">&larr;</span>
            <span>All Events</span>
          </Link>
          {event.isDemoPreview ? (
            <>
              <StatusBadge label="DEMONSTRATION EVENT" tone="pending" />
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-amber-900">
                SAMPLE CONTENT - NOT A REAL CHURCH EVENT
              </span>
            </>
          ) : null}
        </div>
      </PageHeader>

      <section className="bg-white py-20 sm:py-28">
        <Container>
          {event.isDemoPreview ? (
            <div className="mb-10 border border-amber-200 bg-amber-50/70 p-5 text-sm leading-relaxed text-amber-950">
              <p className="font-semibold uppercase tracking-[0.08em]">
                DEMONSTRATION EVENT &middot; SAMPLE CONTENT - NOT A REAL CHURCH EVENT
              </p>
              <p className="mt-1">
                This removable fixture uses fictional placeholder information so
                you can preview the event detail layout. Registration and
                ticketing are disabled.
              </p>
            </div>
          ) : null}

          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-7">
              <dl className="divide-y divide-stone-200 border-y border-stone-200">
                <div className="py-4">
                  <dt className="text-xs font-medium uppercase tracking-[0.16em] text-[#8c6a3f]">
                    Date &amp; Time
                  </dt>
                  <dd className="mt-1 text-base text-stone-900">
                    {formatEventDate(event.startDate)}
                    {event.endDate ? ` — ${formatEventDate(event.endDate)}` : ""}
                  </dd>
                </div>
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

              {event.summary ? (
                <p className="text-lg leading-[1.85] text-stone-800">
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
                {event.isDemoPreview ? (
                  <span className="inline-flex cursor-not-allowed items-center border border-stone-300 bg-stone-100 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-stone-500">
                    Registration Disabled in Sample Preview
                  </span>
                ) : event.registrationUrl ? (
                  <a
                    href={event.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-stone-950 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-stone-800"
                  >
                    <span>Event Details</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                ) : null}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-stone-300 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 transition-colors hover:border-stone-900"
                >
                  <span>Contact Church Office</span>
                </Link>
              </div>
            </div>

            {event.image ? (
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                  <Image
                    src={event.image.url}
                    alt={event.image.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            ) : null}
          </div>
        </Container>
      </section>
    </>
  );
}
