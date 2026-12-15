"use client";

import Image from "next/image";
import Link from "next/link";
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
  const [menuOpen, setMenuOpen] = useState(false);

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

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/95 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src={settings.logo.url}
            alt={settings.logo.alt}
            width={154}
            height={55}
            priority
            className="h-11 w-auto object-contain sm:h-12"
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
                className="text-xs font-medium uppercase tracking-[0.14em] text-stone-700 transition-colors hover:text-stone-950"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="text-xs font-medium uppercase tracking-[0.14em] text-stone-700 transition-colors hover:text-stone-950"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-stone-300 text-stone-800 transition-colors hover:border-stone-900 hover:text-stone-950 lg:hidden"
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
