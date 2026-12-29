"use client";

import Image from "next/image";
import Link from "next/link";

import type { ResolvedEvent } from "@/lib/site-content";

interface EventsShowcaseProps {
  events: ResolvedEvent[];
}

function EventShowcaseCard({
  event,
  isDuplicate = false,
}: {
  event: ResolvedEvent;
  isDuplicate?: boolean;
}) {
  const cardContent = (
    <>
      {event.image ? (
        <Image
          src={event.image.url}
          alt={isDuplicate ? "" : event.image.alt}
          fill
          loading="eager"
          sizes="(max-width: 639px) 82vw, (max-width: 1023px) 50vw, 25vw"
          className={`object-cover ${event.imagePosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
        />
      ) : null}

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-colors duration-500 ${
          event.summary
            ? "group-hover:from-black/90 group-hover:via-black/55 group-focus-visible:from-black/90 group-focus-visible:via-black/55"
            : ""
        }`}
      />

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <h3 className="font-serif text-2xl font-normal leading-tight tracking-tight text-white">
          {event.title}
        </h3>
        {event.summary ? (
          <p className="mt-0 max-h-0 overflow-hidden text-sm leading-relaxed text-stone-100 opacity-0 transition-all duration-500 ease-out group-hover:mt-2.5 group-hover:max-h-36 group-hover:opacity-100 group-focus-visible:mt-2.5 group-focus-visible:max-h-36 group-focus-visible:opacity-100 motion-reduce:mt-2.5 motion-reduce:max-h-36 motion-reduce:opacity-100">
            {event.summary}
          </p>
        ) : null}
      </div>
    </>
  );

  const linkClass =
    "group relative block aspect-[4/5] w-full overflow-hidden bg-stone-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900";

  return (
    <article className="w-[82cqw] shrink-0 px-2.5 sm:w-[50cqw] sm:px-3 lg:w-[25cqw] motion-reduce:w-full motion-reduce:px-0">
      {event.externalUrl ? (
        <a
          href={event.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isDuplicate ? -1 : undefined}
          className={linkClass}
        >
          {cardContent}
        </a>
      ) : (
        <Link
          href={`/events/${event.slug}`}
          tabIndex={isDuplicate ? -1 : undefined}
          className={linkClass}
        >
          {cardContent}
        </Link>
      )}
    </article>
  );
}

export function EventsShowcase({ events }: EventsShowcaseProps) {
  if (events.length === 0) {
    return null;
  }

  return (
    <div
      className="events-marquee-viewport overflow-hidden [container-type:inline-size]"
      aria-label="Church events"
    >
      <div className="events-marquee-track flex w-max motion-reduce:grid motion-reduce:w-full motion-reduce:grid-cols-1 motion-reduce:gap-6 sm:motion-reduce:grid-cols-2 lg:motion-reduce:grid-cols-3">
        <div className="flex shrink-0 motion-reduce:contents">
          {events.map((event) => (
            <EventShowcaseCard key={event.id} event={event} />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 motion-reduce:hidden"
        >
          {events.map((event) => (
            <EventShowcaseCard
              key={`${event.id}-loop`}
              event={event}
              isDuplicate
            />
          ))}
        </div>
      </div>
    </div>
  );
}
