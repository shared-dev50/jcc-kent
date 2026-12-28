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
const SLOW_LOAD_FALLBACK_MS = 1500;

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
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [showSlowFallback, setShowSlowFallback] = useState(false);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const shouldUseVideo =
    !prefersReducedMotion && !videoFailed && !autoplayBlocked;
  const shouldShowPoster = !shouldUseVideo || (showSlowFallback && !isVideoReady);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldUseVideo) {
      return;
    }

    let cancelled = false;
    video.muted = true;

    const handleReady = () => {
      if (!cancelled) {
        setIsVideoReady(true);
      }
    };

    if (video.readyState >= 2) {
      queueMicrotask(handleReady);
    }

    video.addEventListener("loadeddata", handleReady);
    video.addEventListener("canplay", handleReady);

    const slowFallbackTimer = window.setTimeout(() => {
      if (!cancelled && video.readyState < 2) {
        setShowSlowFallback(true);
      }
    }, SLOW_LOAD_FALLBACK_MS);

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise.then(
        () => {
          if (!cancelled && video.readyState >= 2) {
            setIsVideoReady(true);
          }
        },
        () => {
          if (!cancelled) {
            setAutoplayBlocked(true);
          }
        },
      );
    }

    return () => {
      cancelled = true;
      window.clearTimeout(slowFallbackTimer);
      video.removeEventListener("loadeddata", handleReady);
      video.removeEventListener("canplay", handleReady);
    };
  }, [shouldUseVideo]);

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
      <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-950 to-black">
        {shouldShowPoster ? (
          <Image
            src={posterUrl}
            alt={posterAlt}
            fill
            preload={prefersReducedMotion}
            fetchPriority={prefersReducedMotion ? "high" : undefined}
            loading={prefersReducedMotion ? undefined : "eager"}
            sizes="100vw"
            className="object-cover object-[42%_center] md:object-center"
          />
        ) : null}

        {shouldUseVideo ? (
          <video
            ref={videoRef}
            aria-hidden="true"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedData={() => setIsVideoReady(true)}
            onCanPlay={() => setIsVideoReady(true)}
            onError={() => setVideoFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover object-[42%_center] transition-opacity duration-500 ease-out motion-reduce:transition-none md:object-center ${
              isVideoReady ? "opacity-100" : "opacity-0"
            }`}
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
