"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

import { Container } from "@/components/layout/Container";
import type { HeroSlideData } from "@/lib/homepage-data";

interface HeroSlideshowProps {
  slides: HeroSlideData[];
}

const SLIDE_INTERVAL_MS = 6500;
const NEXT_SLIDE_PREFETCH_DELAY_MS = 2500;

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

export function HeroSlideshow({ slides }: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [mountedIndices, setMountedIndices] = useState<number[]>([0]);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const total = slides.length;
  const currentIndex = total > 0 ? activeIndex % total : 0;
  const activeSlide = slides[currentIndex];
  const isAutoPlaying = total > 1 && !userPaused && !prefersReducedMotion;

  const selectSlide = useCallback((nextIndex: number) => {
    setMountedIndices((prev) =>
      prev.includes(nextIndex) ? prev : [...prev, nextIndex],
    );
    setActiveIndex(nextIndex);
  }, []);

  const goToNext = useCallback(() => {
    selectSlide((currentIndex + 1) % total);
  }, [currentIndex, selectSlide, total]);

  const goToPrev = useCallback(() => {
    selectSlide((currentIndex - 1 + total) % total);
  }, [currentIndex, selectSlide, total]);

  useEffect(() => {
    if (!isAutoPlaying) {
      return;
    }
    const nextIndex = (currentIndex + 1) % total;
    const prefetchTimer = window.setTimeout(() => {
      setMountedIndices((prev) =>
        prev.includes(nextIndex) ? prev : [...prev, nextIndex],
      );
    }, NEXT_SLIDE_PREFETCH_DELAY_MS);

    const advanceTimer = window.setTimeout(() => {
      selectSlide(nextIndex);
    }, SLIDE_INTERVAL_MS);

    return () => {
      window.clearTimeout(prefetchTimer);
      window.clearTimeout(advanceTimer);
    };
  }, [currentIndex, isAutoPlaying, selectSlide, total]);

  if (!activeSlide) {
    return null;
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Jubilee Covenant Ministries worship photography"
      className="relative flex min-h-[calc(100svh-5rem)] w-full items-end overflow-hidden bg-stone-950"
    >
      <div className="absolute inset-0">
        {slides.map((slide, index) => {
          const isActive = index === currentIndex;
          const isMounted = isActive || mountedIndices.includes(index);
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out motion-reduce:transition-none ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              {isMounted ? (
                <Image
                  src={slide.image.url}
                  alt={slide.image.alt}
                  fill
                  preload={index === 0}
                  fetchPriority={index === 0 ? "high" : undefined}
                  loading={index === 0 ? undefined : "eager"}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              ) : null}
            </div>
          );
        })}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/30"
        />
      </div>

      <Container className="relative z-10 flex w-full flex-col justify-end pb-12 pt-28 sm:pb-16 lg:pb-20">
        <div className="max-w-3xl">
          {activeSlide.eyebrow ? (
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-stone-200/90">
              {activeSlide.eyebrow}
            </p>
          ) : null}

          <h1 className="mt-4 font-serif text-5xl font-normal leading-[1.03] tracking-[-0.015em] text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            {activeSlide.headline}
          </h1>

          {activeSlide.subheadline ? (
            <p className="mt-5 text-lg font-light tracking-wide text-stone-200 sm:text-xl">
              {activeSlide.subheadline}
            </p>
          ) : null}

          {activeSlide.primaryCtaLabel && activeSlide.primaryCtaHref ? (
            <div className="mt-9">
              <Link
                href={activeSlide.primaryCtaHref}
                className="inline-flex items-center gap-3 bg-white px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-stone-950 transition-colors hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>{activeSlide.primaryCtaLabel}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          ) : null}
        </div>

        {total > 1 ? (
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5 sm:mt-16">
            <div
              className="flex items-center gap-2"
              role="group"
              aria-label="Choose hero slide"
            >
              {slides.map((slide, index) => {
                const isActive = index === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Go to slide ${index + 1} of ${total}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setActiveIndex(index)}
                    className="group flex h-8 items-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span
                      className={`block h-[2px] transition-all duration-300 motion-reduce:transition-none ${
                        isActive
                          ? "w-8 bg-white sm:w-10"
                          : "w-4 bg-white/40 group-hover:bg-white/75 sm:w-5"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-white">
              <span
                aria-live="polite"
                className="mr-2 font-mono text-xs tracking-wider text-stone-300"
              >
                {String(currentIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/30 text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
                aria-label="Next slide"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/30 text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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

              {!prefersReducedMotion ? (
                <button
                  type="button"
                  onClick={() => setUserPaused((prev) => !prev)}
                  aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
                  aria-pressed={userPaused}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/30 text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {userPaused ? (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5"
                      fill="currentColor"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  ) : (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5"
                      fill="currentColor"
                    >
                      <path d="M7 5h3.5v14H7zm6.5 0H17v14h-3.5z" />
                    </svg>
                  )}
                </button>
              ) : null}
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
