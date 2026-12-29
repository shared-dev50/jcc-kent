"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

import type { ResolvedMinistry } from "@/lib/site-content";

interface MinistriesCarouselProps {
  ministries: ResolvedMinistry[];
  headingLevel?: "h2" | "h3";
}

const AUTO_ADVANCE_INTERVAL_MS = 4500;

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function subscribeViewport(callback: () => void) {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

function getVisibleCountSnapshot(): number {
  const width = window.innerWidth;
  if (width >= 1024) {
    return 3;
  }
  if (width >= 640) {
    return 2;
  }
  return 1;
}

function getVisibleCountServerSnapshot(): number {
  return 3;
}

export function MinistriesCarousel({
  ministries,
  headingLevel = "h2",
}: MinistriesCarouselProps) {
  const CardHeading = headingLevel;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocusWithin, setHasFocusWithin] = useState(false);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const visibleCount = useSyncExternalStore(
    subscribeViewport,
    getVisibleCountSnapshot,
    getVisibleCountServerSnapshot,
  );

  const total = ministries.length;
  const maxIndex = Math.max(total - visibleCount, 0);
  const currentIndex = Math.min(activeIndex, maxIndex);
  const isPaused = isHovered || hasFocusWithin || prefersReducedMotion;
  const isAutoPlaying = maxIndex > 0 && !isPaused;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => {
      const clamped = Math.min(prev, maxIndex);
      return clamped >= maxIndex ? 0 : clamped + 1;
    });
  }, [maxIndex]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => {
      const clamped = Math.min(prev, maxIndex);
      return clamped <= 0 ? maxIndex : clamped - 1;
    });
  }, [maxIndex]);

  useEffect(() => {
    if (!isAutoPlaying) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const clamped = Math.min(prev, maxIndex);
        return clamped >= maxIndex ? 0 : clamped + 1;
      });
    }, AUTO_ADVANCE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, maxIndex]);

  if (total === 0) {
    return null;
  }

  const totalSteps = maxIndex + 1;
  const translateExpression =
    visibleCount === 3
      ? `calc(-1 * ${currentIndex} * ((100% + 2rem) / 3))`
      : visibleCount === 2
        ? `calc(-1 * ${currentIndex} * ((100% + 2rem) / 2))`
        : `calc(-1 * ${currentIndex} * (100% + 2rem))`;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Church ministries"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setHasFocusWithin(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          goToNext();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          goToPrev();
        }
      }}
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-5">
        <div className="flex items-center gap-4">
          <span
            aria-live="polite"
            className="font-mono text-xs tracking-[0.18em] text-stone-600"
          >
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(totalSteps).padStart(2, "0")}
          </span>
          <span className="text-xs uppercase tracking-[0.18em] text-stone-500">
            {total} Ministries
          </span>
        </div>

        {maxIndex > 0 ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous ministry"
              className="inline-flex h-10 w-10 items-center justify-center border border-stone-300 bg-white text-stone-900 transition-colors hover:border-[#8c6a3f] hover:bg-[#8c6a3f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next ministry"
              className="inline-flex h-10 w-10 items-center justify-center border border-stone-300 bg-white text-stone-900 transition-colors hover:border-[#8c6a3f] hover:bg-[#8c6a3f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        ) : null}
      </div>

      <div className="overflow-hidden">
        <div
          style={{ transform: `translate3d(${translateExpression}, 0, 0)` }}
          className="flex gap-8 transition-transform duration-700 ease-out motion-reduce:transition-none"
        >
          {ministries.map((ministry) => {
            const previewText = ministry.summary || ministry.paragraphs[0];
            return (
              <article
                key={ministry.id}
                className="w-full shrink-0 sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]"
              >
                <Link
                  href={`/ministries/${ministry.slug}`}
                  className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                    <Image
                      src={ministry.image.url}
                      alt={ministry.image.alt}
                      fill
                      loading="eager"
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

                    <CardHeading className="mt-1 font-serif text-2xl font-normal tracking-tight text-stone-950 transition-colors group-hover:text-[#8c6a3f]">
                      {ministry.title}
                    </CardHeading>

                    {previewText ? (
                      <>
                        <p className="mt-3 line-clamp-3 text-sm leading-[1.8] text-stone-700">
                          {previewText}
                        </p>
                        <div className="mt-auto pt-5">
                          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 underline decoration-stone-400 underline-offset-4 transition-colors group-hover:text-[#8c6a3f] group-hover:decoration-[#8c6a3f]">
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
      </div>

      {totalSteps > 1 ? (
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-1.5"
          role="group"
          aria-label="Choose ministry slide position"
        >
          {Array.from({ length: totalSteps }).map((_, stepIndex) => {
            const isCurrent = stepIndex === currentIndex;
            return (
              <button
                key={`step-${stepIndex + 1}`}
                type="button"
                aria-label={`Show ministries starting at item ${stepIndex + 1}`}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => setActiveIndex(stepIndex)}
                className="group flex h-8 items-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
              >
                <span
                  className={`block h-[2px] transition-all duration-300 motion-reduce:transition-none ${
                    isCurrent
                      ? "w-8 bg-[#8c6a3f]"
                      : "w-4 bg-stone-300 group-hover:bg-stone-500"
                  }`}
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
