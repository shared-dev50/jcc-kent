"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { Container } from "@/components/layout/Container";
import type { HeroSlideData } from "@/lib/homepage-data";

interface HeroVideoProps {
  slide?: HeroSlideData;
}

const DEFAULT_POSTER_URL = "/images/hero/hero-worship-main.jpg";
const DEFAULT_POSTER_ALT =
  "Congregation worshipping together at Jubilee Covenant Ministries";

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

export function HeroVideo({ slide }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const showVideo = !prefersReducedMotion && !videoFailed;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideo) {
      return;
    }
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Keep the static poster layer visible if autoplay is restricted.
      });
    }
  }, [showVideo]);

  const eyebrow = slide?.eyebrow || "Jubilee Covenant Ministries";
  const headline = slide?.headline || "Worship With Us";
  const subheadline = slide?.subheadline || "Join us every Sunday.";
  const supportingText = subheadline.endsWith(".")
    ? subheadline
    : `${subheadline}.`;
  const ctaLabel = slide?.primaryCtaLabel || "Plan Your Visit";
  const ctaHref = slide?.primaryCtaHref || "/contact";
  const posterUrl = slide?.image.url || DEFAULT_POSTER_URL;
  const posterAlt = slide?.image.alt || DEFAULT_POSTER_ALT;

  return (
    <section
      aria-label={headline}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-stone-950"
    >
      <div className="absolute inset-0">
        <Image
          src={posterUrl}
          alt={posterAlt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[42%_center] md:object-center"
        />

        {showVideo ? (
          <video
            ref={videoRef}
            aria-hidden="true"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={posterUrl}
            onError={() => setVideoFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-[42%_center] md:object-center"
          >
            <source src="/videos/video.mp4" type="video/mp4" />
          </video>
        ) : null}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent"
        />
      </div>

      <Container className="relative z-10 w-full pb-14 pt-32 sm:pb-20 lg:pb-24">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-stone-200/90 sm:text-xs">
            {eyebrow}
          </p>

          <h1 className="mt-4 font-serif text-5xl font-normal leading-[1.02] tracking-[-0.015em] text-white sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            {headline}
          </h1>

          <p className="mt-5 text-base font-light tracking-[0.02em] text-stone-200 sm:text-xl">
            {supportingText}
          </p>

          <div className="mt-9">
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-3 bg-white px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-stone-950 transition-colors duration-200 hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>{ctaLabel}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
