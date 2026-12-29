import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import type { ResolvedSiteSettings } from "@/lib/homepage-data";

import { Container } from "./Container";

interface SiteFooterProps {
  settings: ResolvedSiteSettings;
}

interface SocialPlatformItem {
  platform: "Facebook" | "X" | "YouTube" | "Instagram" | "TikTok";
  defaultUrl: string;
  label: string;
  icon: ReactNode;
}

const FOOTER_SOCIAL_PLATFORMS: SocialPlatformItem[] = [
  {
    platform: "Facebook",
    defaultUrl: "https://web.facebook.com/jubileecovenant",
    label: "Jubilee Covenant Ministries on Facebook",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="currentColor"
      >
        <path d="M13.5 21v-7.5h2.5l.5-3h-3V8.75c0-.87.24-1.46 1.5-1.46h1.6V4.6c-.28-.04-1.23-.1-2.34-.1-2.32 0-3.9 1.42-3.9 4.02v1.98H7.8v3h2.56V21h3.14z" />
      </svg>
    ),
  },
  {
    platform: "X",
    defaultUrl: "#",
    label: "Jubilee Covenant Ministries on X",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="currentColor"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    platform: "YouTube",
    defaultUrl: "#",
    label: "Jubilee Covenant Ministries on YouTube",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
      >
        <rect
          x="2.5"
          y="5"
          width="19"
          height="14"
          rx="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <polygon points="10,9 16,12 10,15" fill="currentColor" />
      </svg>
    ),
  },
  {
    platform: "Instagram",
    defaultUrl: "#",
    label: "Jubilee Covenant Ministries on Instagram",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    platform: "TikTok",
    defaultUrl: "#",
    label: "Jubilee Covenant Ministries on TikTok",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="currentColor"
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.31 0 .62.05.91.15V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.77 1.52V6.81a4.8 4.8 0 0 1-.86-.12z" />
      </svg>
    ),
  },
];

export function SiteFooter({ settings }: SiteFooterProps) {
  const currentYear = new Date().getFullYear();

  const filteredAddresses = Array.from(
    new Set(
      settings.addresses.filter(
        (address) => !/835\s+Central\s+Ave\s+N/i.test(address),
      ),
    ),
  );
  const primaryAddress =
    filteredAddresses[0] || "827 Central Ave N, Kent, WA 98032";

  const footerLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Ministries", href: "/ministries" },
    { label: "Get Involved", href: "/get-involved" },
    { label: "Prayer", href: "/prayer" },
    { label: "Events", href: "/events" },
    { label: "Media", href: "/media" },
    { label: "Give", href: settings.givingUrl || "/give" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <footer className="border-t border-stone-800 bg-[#141311] text-stone-300">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Image
                src={settings.logo.url}
                alt={settings.logo.alt}
                width={154}
                height={55}
                loading="lazy"
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>

            <p className="font-serif text-xl font-normal tracking-tight text-white">
              {settings.churchName}
            </p>

            {settings.footerBlurb ? (
              <p className="max-w-md text-sm leading-relaxed text-stone-400">
                {settings.footerBlurb}
              </p>
            ) : null}
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-stone-500">
              Navigation
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {footerLinks.map((item) => {
                const isExternal = /^https?:\/\//.test(item.href);
                return (
                  <li key={item.label}>
                    {isExternal ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-stone-300 transition-colors hover:text-white"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-stone-300 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-stone-500">
              Location &amp; Contact
            </h2>
            <address className="space-y-2 not-italic text-sm leading-relaxed text-stone-300">
              <p>{primaryAddress}</p>
              {settings.email ? (
                <p className="pt-1">
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-stone-200 underline decoration-stone-600 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                  >
                    {settings.email}
                  </a>
                </p>
              ) : null}
            </address>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {FOOTER_SOCIAL_PLATFORMS.map((item) => {
                const sanityOverride = settings.socialLinks.find(
                  (social) =>
                    social.platform.trim().toLowerCase() ===
                    item.platform.toLowerCase(),
                );
                const href = sanityOverride?.url?.trim() || item.defaultUrl;
                const isExternal = /^https?:\/\//.test(href);
                return (
                  <a
                    key={item.platform}
                    href={href}
                    aria-label={item.label}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-800 bg-stone-900/60 text-stone-300 transition-colors hover:border-[#8c6a3f] hover:bg-[#8c6a3f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {item.icon}
                  </a>
                );
              })}
            </div>

            <div className="border-t border-stone-800/80 pt-4">
              <Link
                href="/prayer"
                className="inline-flex items-center gap-2 text-sm text-stone-200 underline decoration-stone-600 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                <span>Submit a Prayer Request</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-stone-800/80 pt-8 text-xs text-stone-500">
          <p>
            &copy; {currentYear} {settings.churchName}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
