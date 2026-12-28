"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import type { ResolvedSiteSettings } from "@/lib/homepage-data";

import { Container } from "./Container";

interface SiteHeaderProps {
  settings: ResolvedSiteSettings;
}

interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export function SiteHeader({ settings }: SiteHeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [menuOpen, setMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);

  const navItems: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Ministries", href: "/ministries" },
    { label: "Events", href: "/events" },
    { label: "Media", href: "/media" },
    {
      label: "Give",
      href: settings.givingUrl || "/give",
      external: Boolean(
        settings.givingUrl && /^https?:\/\//.test(settings.givingUrl),
      ),
    },
    { label: "Contact", href: "/contact" },
  ];

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const updateScrollState = () => {
      const y = window.scrollY;
      const heroThreshold = Math.max(window.innerHeight - 96, 80);
      setHasScrolled(y > 24);
      setIsPastHero(y >= heroThreshold);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isOverlayMode = isHome && !isPastHero && !menuOpen;

  const headerSurfaceClass = !isOverlayMode
    ? "border-stone-200/80 bg-white/95 backdrop-blur-md"
    : hasScrolled
      ? "border-white/15 bg-stone-950/55 backdrop-blur-md"
      : "border-transparent bg-transparent";

  const navLinkClass = isOverlayMode
    ? "text-xs font-medium uppercase tracking-[0.14em] text-white/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    : "text-xs font-medium uppercase tracking-[0.14em] text-stone-700 transition-colors hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900";

  const focusOutlineClass = isOverlayMode
    ? "focus-visible:outline-white"
    : "focus-visible:outline-stone-900";

  return (
    <header
      className={`${
        isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-50 border-b transition-colors duration-300 ${headerSurfaceClass}`}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className={`flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 ${focusOutlineClass}`}
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src={settings.logo.url}
            alt={settings.logo.alt}
            width={154}
            height={55}
            loading="eager"
            className={`h-11 w-auto object-contain transition-[filter] duration-300 sm:h-12 ${
              isOverlayMode ? "brightness-0 invert" : ""
            }`}
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={navLinkClass}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={navLinkClass}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <button
          type="button"
          className={`inline-flex h-10 w-10 items-center justify-center border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden ${
            isOverlayMode
              ? "border-white/40 text-white hover:border-white hover:bg-white/10 focus-visible:outline-white"
              : "border-stone-300 text-stone-800 hover:border-stone-900 hover:text-stone-950 focus-visible:outline-stone-900"
          }`}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </Container>

      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-stone-200 bg-white lg:hidden"
        >
          <Container className="py-5">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-stone-100">
              {navItems.map((item) =>
                item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 text-sm font-medium uppercase tracking-[0.14em] text-stone-800 transition-colors hover:text-stone-950"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="py-3.5 text-sm font-medium uppercase tracking-[0.14em] text-stone-800 transition-colors hover:text-stone-950"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
