"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import type { ResolvedSiteSettings } from "@/lib/homepage-data";

import { Container } from "./Container";

export interface HeaderMinistryLink {
  title: string;
  slug: string;
}

export interface HeaderEventLink {
  title: string;
  slug: string;
  externalUrl?: string;
}

interface SiteHeaderProps {
  settings: ResolvedSiteSettings;
  ministries?: HeaderMinistryLink[];
  events?: HeaderEventLink[];
}

interface DropdownLink {
  label: string;
  href: string;
  external?: boolean;
}

interface NavItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  children?: DropdownLink[];
}

const DEFAULT_HEADER_MINISTRIES: HeaderMinistryLink[] = [
  { title: "Women’s Ministry", slug: "womens-ministry" },
  { title: "JCC Kidz Church", slug: "jcc-kidz-church" },
  { title: "JCC Teens Ministry", slug: "jcc-teens-ministry" },
  { title: "Intercessory Ministry", slug: "intercessory-ministry" },
  { title: "Praise & Worship Ministry", slug: "praise-worship-ministry" },
  { title: "Men’s Ministry", slug: "mens-ministry" },
  { title: "Outreach Ministry", slug: "outreach-ministry" },
  { title: "Hospitality", slug: "hospitality" },
  { title: "Church Keepers", slug: "church-keepers" },
  { title: "Couples Ministry", slug: "couples-ministry" },
];

const DEFAULT_HEADER_EVENTS: HeaderEventLink[] = [
  {
    title: "Hello Gorgeous",
    slug: "hello-gorgeous",
    externalUrl: "https://jcckent.org/hellog/",
  },
  { title: "Sounds of Abundance", slug: "sounds-of-abundance" },
  { title: "Kidz Festival", slug: "kidz-festival" },
  { title: "Ladies Cruise", slug: "ladies-cruise" },
  { title: "Men's Breakfast", slug: "mens-breakfast" },
  { title: "Judah Praise", slug: "judah-praise" },
];

export function SiteHeader({
  settings,
  ministries = DEFAULT_HEADER_MINISTRIES,
  events = DEFAULT_HEADER_EVENTS,
}: SiteHeaderProps) {
  const rawPathname = usePathname();
  const pathname =
    !rawPathname || rawPathname === "/index" || rawPathname === "/index/"
      ? "/"
      : rawPathname;
  const isHome = pathname === "/";

  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrollState, setScrollState] = useState({
    route: "/",
    hasScrolled: false,
    isPastHero: false,
  });
  const wasInnerPageRef = useRef(false);

  const isSyncedHome = isHome && scrollState.route === pathname;
  const hasScrolled = isSyncedHome ? scrollState.hasScrolled : false;
  const isPastHero = isSyncedHome ? scrollState.isPastHero : false;

  const navItems: NavItem[] = [
    { id: "home", label: "Home", href: "/" },
    {
      id: "about",
      label: "About",
      href: "/about",
      children: [
        { label: "Who We Are", href: "/about" },
        { label: "Meet Our Pastor", href: "/about#pastor" },
        { label: "What We Believe", href: "/about#statement-of-faith" },
        { label: "Get Involved", href: "/get-involved" },
        { label: "Prayer", href: "/prayer" },
      ],
    },
    {
      id: "ministries",
      label: "Ministries",
      href: "/ministries",
      children: ministries.map((m) => ({
        label: m.title,
        href: `/ministries/${m.slug}`,
      })),
    },
    {
      id: "events",
      label: "Events",
      href: "/events",
      children: events.map((e) => ({
        label: e.title,
        href: e.externalUrl || `/events/${e.slug}`,
        external: Boolean(e.externalUrl),
      })),
    },
    { id: "media", label: "Media", href: "/media" },
    {
      id: "give",
      label: "Give",
      href: settings.givingUrl || "/give",
      external: Boolean(
        settings.givingUrl && /^https?:\/\//.test(settings.givingUrl),
      ),
    },
    { id: "contact", label: "Contact", href: "/contact" },
  ];

  const isPathMatch = (href: string): boolean => {
    if (href === "/") {
      return pathname === "/";
    }
    const baseHref = href.split("#")[0];
    return pathname === baseHref || pathname.startsWith(`${baseHref}/`);
  };

  const isItemActive = (item: NavItem): boolean => {
    if (item.external) {
      return false;
    }
    if (isPathMatch(item.href)) {
      return true;
    }
    if (item.children) {
      return item.children.some(
        (child) => !child.external && isPathMatch(child.href),
      );
    }
    return false;
  };

  useEffect(() => {
    const cameFromInnerPage = wasInnerPageRef.current;
    wasInnerPageRef.current = !isHome;

    if (!isHome) {
      return;
    }

    let isCancelled = false;
    let resetCompleted = false;

    const updateScrollState = () => {
      if (isCancelled) {
        return;
      }
      const y = Math.max(window.scrollY, 0);
      const heroThreshold = Math.max(window.innerHeight - 96, 80);
      const nextHasScrolled = y > 24;
      const nextIsPastHero = y >= heroThreshold;
      setScrollState((prev) =>
        prev.route === "/" &&
        prev.hasScrolled === nextHasScrolled &&
        prev.isPastHero === nextIsPastHero
          ? prev
          : {
              route: "/",
              hasScrolled: nextHasScrolled,
              isPastHero: nextIsPastHero,
            },
      );
    };

    const attachTrackingListeners = () => {
      window.addEventListener("scroll", updateScrollState, { passive: true });
      window.addEventListener("resize", updateScrollState, { passive: true });
      window.addEventListener("pageshow", updateScrollState);
    };

    const handleScrollReset = () => {
      if (isCancelled || resetCompleted) {
        return;
      }
      if (Math.max(window.scrollY, 0) <= 24) {
        resetCompleted = true;
        window.removeEventListener("scroll", handleScrollReset);
        updateScrollState();
        attachTrackingListeners();
      }
    };

    const awaitingScrollReset =
      cameFromInnerPage &&
      !window.location.hash &&
      Math.max(window.scrollY, 0) > 24;

    if (awaitingScrollReset) {
      window.addEventListener("scroll", handleScrollReset, { passive: true });
    } else {
      updateScrollState();
      attachTrackingListeners();
    }

    return () => {
      isCancelled = true;
      window.removeEventListener("scroll", handleScrollReset);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      window.removeEventListener("pageshow", updateScrollState);
      setScrollState({
        route: "",
        hasScrolled: false,
        isPastHero: false,
      });
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen && !openDropdown) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, openDropdown]);

  const isOverlayMode = isHome && !isPastHero && !menuOpen;
  const isSolidBlackScrolled = isHome && isPastHero && !menuOpen;
  const isInnerPage = !isHome;
  const isLightHomeMenuBar = isHome && menuOpen;
  const isLightForeground = !isLightHomeMenuBar;

  const headerSurfaceClass = isLightHomeMenuBar
    ? "border-stone-200 bg-white"
    : isInnerPage || isSolidBlackScrolled
      ? "border-stone-800 bg-black"
      : hasScrolled
        ? "border-white/15 bg-stone-950/55 backdrop-blur-md"
        : "border-transparent bg-transparent";

  const focusOutlineClass = isLightForeground
    ? "focus-visible:outline-white"
    : "focus-visible:outline-black";

  const getDesktopLinkClass = (active: boolean) =>
    `relative inline-flex items-center px-2.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${focusOutlineClass} ${
      isLightForeground
        ? active
          ? "text-white hover:bg-[#8c6a3f] hover:text-white after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-px after:bg-[#c7a77b] hover:after:bg-transparent"
          : "text-white hover:bg-[#8c6a3f] hover:text-white"
        : active
          ? "text-black hover:bg-[#8c6a3f] hover:text-white after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-[1.5px] after:bg-[#8c6a3f] hover:after:bg-transparent"
          : "text-black hover:bg-[#8c6a3f] hover:text-white"
    }`;

  return (
    <header
      className={`${
        isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
      } z-50 border-b transition-colors duration-300 ${headerSurfaceClass}`}
    >
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className={`flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 ${focusOutlineClass}`}
          onClick={() => {
            setMenuOpen(false);
            setOpenDropdown(null);
          }}
        >
          <Image
            src={settings.logo.url}
            alt={settings.logo.alt}
            width={154}
            height={55}
            loading="eager"
            className={`h-11 w-auto object-contain transition-[filter] duration-300 sm:h-12 ${
              isLightForeground ? "brightness-0 invert" : ""
            }`}
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1.5 lg:flex xl:gap-2"
        >
          {navItems.map((item) => {
            const active = isItemActive(item);
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isOpen = openDropdown === item.id;

            if (item.external) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={getDesktopLinkClass(false)}
                >
                  {item.label}
                </a>
              );
            }

            if (hasChildren && item.children) {
              const menuId = `desktop-menu-${item.id}`;
              return (
                <div
                  key={item.id}
                  className="relative flex items-center"
                  onMouseEnter={() => setOpenDropdown(item.id)}
                  onMouseLeave={() =>
                    setOpenDropdown((prev) => (prev === item.id ? null : prev))
                  }
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpenDropdown((prev) =>
                        prev === item.id ? null : prev,
                      );
                    }
                  }}
                >
                  <Link
                    href={item.href}
                    aria-current={isPathMatch(item.href) ? "page" : undefined}
                    onClick={() => setOpenDropdown(null)}
                    className={getDesktopLinkClass(active)}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={menuId}
                    aria-label={`${item.label} submenu`}
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === item.id ? null : item.id,
                      )
                    }
                    className={`inline-flex h-6 w-6 items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${focusOutlineClass} ${
                      isLightForeground
                        ? "text-white hover:bg-[#8c6a3f] hover:text-white"
                        : "text-black hover:bg-[#8c6a3f] hover:text-white"
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className={`h-3 w-3 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </button>

                  {isOpen ? (
                    <div
                      id={menuId}
                      className="absolute left-0 top-full z-50 pt-3"
                    >
                      <ul
                        className={`min-w-56 border py-2 shadow-lg ${
                          isInnerPage
                            ? "border-stone-800 bg-black"
                            : "border-stone-200 bg-white"
                        }`}
                      >
                        {item.children.map((child) => {
                          const childExact =
                            !child.external &&
                            !child.href.includes("#") &&
                            pathname === child.href;
                          const childClass = `block px-4 py-2 text-xs font-medium tracking-[0.06em] transition-colors focus-visible:outline-2 focus-visible:outline-inset ${
                            isInnerPage
                              ? `focus-visible:outline-white ${
                                  childExact
                                    ? "border-l-2 border-[#c7a77b] bg-stone-900 text-white hover:bg-[#8c6a3f] hover:text-white"
                                    : "text-stone-100 hover:bg-[#8c6a3f] hover:text-white"
                                }`
                              : `focus-visible:outline-black ${
                                  childExact
                                    ? "border-l-2 border-[#8c6a3f] bg-[#f4f0e9] text-black hover:bg-[#8c6a3f] hover:text-white"
                                    : "text-black hover:bg-[#8c6a3f] hover:text-white"
                                }`
                          }`;
                          return (
                            <li key={child.href}>
                              {child.external ? (
                                <a
                                  href={child.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => setOpenDropdown(null)}
                                  className={childClass}
                                >
                                  {child.label}
                                </a>
                              ) : (
                                <Link
                                  href={child.href}
                                  aria-current={childExact ? "page" : undefined}
                                  onClick={() => setOpenDropdown(null)}
                                  className={childClass}
                                >
                                  {child.label}
                                </Link>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ) : null}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isPathMatch(item.href) ? "page" : undefined}
                className={getDesktopLinkClass(active)}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/contact"
            className={`ml-2 inline-flex items-center px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${focusOutlineClass} ${
              isOverlayMode
                ? "border border-white/75 bg-white/10 text-white hover:border-[#8c6a3f] hover:bg-[#8c6a3f] hover:text-white"
                : isInnerPage || isSolidBlackScrolled
                  ? "bg-white text-black hover:bg-[#8c6a3f] hover:text-white"
                  : "bg-black text-white hover:bg-[#8c6a3f] hover:text-white"
            }`}
          >
            Plan Your Visit
          </Link>
        </nav>

        <button
          type="button"
          className={`inline-flex h-10 w-10 items-center justify-center border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden ${
            isLightForeground
              ? "border-white/40 text-white hover:border-[#8c6a3f] hover:bg-[#8c6a3f] hover:text-white focus-visible:outline-white"
              : "border-stone-300 text-black hover:border-[#8c6a3f] hover:bg-[#8c6a3f] hover:text-white focus-visible:outline-black"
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
          className={`max-h-[calc(100svh-5rem)] overflow-y-auto border-t lg:hidden ${
            isInnerPage
              ? "border-stone-800 bg-black"
              : "border-stone-200 bg-white"
          }`}
        >
          <Container className="py-5">
            <nav
              aria-label="Mobile navigation"
              className={`flex flex-col divide-y ${
                isInnerPage ? "divide-stone-800" : "divide-stone-100"
              }`}
            >
              {navItems.map((item) => {
                const active = isItemActive(item);
                if (item.external) {
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-3 py-3 text-sm font-medium uppercase tracking-[0.14em] transition-colors hover:bg-[#8c6a3f] hover:text-white ${
                        isInnerPage ? "text-white" : "text-black"
                      }`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <div key={item.id} className="py-3">
                    <Link
                      href={item.href}
                      aria-current={isPathMatch(item.href) ? "page" : undefined}
                      className={`block border-l-2 px-3 py-1.5 text-sm font-medium uppercase tracking-[0.14em] transition-colors hover:bg-[#8c6a3f] hover:text-white ${
                        isInnerPage
                          ? active
                            ? "border-[#c7a77b] bg-stone-900 text-white"
                            : "border-transparent text-white"
                          : active
                            ? "border-[#8c6a3f] bg-[#f4f0e9] text-black"
                            : "border-transparent text-black"
                      }`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>

                    {item.children && item.children.length > 0 ? (
                      <ul className="mt-2 space-y-1 pl-6">
                        {item.children.map((child) => {
                          const childExact =
                            !child.external &&
                            !child.href.includes("#") &&
                            pathname === child.href;
                          const mobileChildClass = `block px-3 py-1.5 text-xs font-medium tracking-[0.06em] transition-colors hover:bg-[#8c6a3f] hover:text-white ${
                            isInnerPage
                              ? childExact
                                ? "border-l-2 border-[#c7a77b] bg-stone-900 text-white"
                                : "text-stone-200"
                              : childExact
                                ? "border-l-2 border-[#8c6a3f] bg-[#f4f0e9] text-black"
                                : "text-black"
                          }`;
                          return (
                            <li key={child.href}>
                              {child.external ? (
                                <a
                                  href={child.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={mobileChildClass}
                                  onClick={() => setMenuOpen(false)}
                                >
                                  {child.label}
                                </a>
                              ) : (
                                <Link
                                  href={child.href}
                                  aria-current={childExact ? "page" : undefined}
                                  className={mobileChildClass}
                                  onClick={() => setMenuOpen(false)}
                                >
                                  {child.label}
                                </Link>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    ) : null}
                  </div>
                );
              })}

              <div className="pt-4">
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className={`inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors hover:bg-[#8c6a3f] hover:text-white ${
                    isInnerPage
                      ? "bg-white text-black"
                      : "bg-black text-white"
                  }`}
                >
                  <span>Plan Your Visit</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
