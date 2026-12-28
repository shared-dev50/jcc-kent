import Image from "next/image";
import Link from "next/link";

import type { ResolvedSiteSettings } from "@/lib/homepage-data";

import { Container } from "./Container";

interface SiteFooterProps {
  settings: ResolvedSiteSettings;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  const currentYear = new Date().getFullYear();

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
          <div className="space-y-6 lg:col-span-5">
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

            <div className="space-y-1.5">
              <p className="font-serif text-xl font-normal tracking-tight text-white">
                {settings.churchName}
              </p>
              <p className="text-xs uppercase tracking-[0.18em] text-stone-500">
                Kent, Washington &middot; Sundays
              </p>
            </div>

            <div className="border-t border-stone-800/80 pt-5">
              <p className="text-xs uppercase tracking-[0.16em] text-stone-500">
                Need Prayer?
              </p>
              <Link
                href="/prayer"
                className="mt-2 inline-flex items-center gap-2 text-sm text-stone-200 underline decoration-stone-600 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                <span>Submit a Prayer Request</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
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
              Locations &amp; Contact
            </h2>
            <address className="space-y-2 not-italic text-sm leading-relaxed text-stone-300">
              {settings.addresses.map((address) => (
                <p key={address}>{address}</p>
              ))}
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

            {settings.socialLinks.length > 0 ? (
              <div className="flex flex-wrap gap-4 pt-2 text-xs uppercase tracking-[0.14em] text-stone-400">
                {settings.socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {social.platform}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-stone-800/80 pt-8 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {settings.churchName}. All rights reserved.
          </p>
          <p>Kent, Washington</p>
        </div>
      </Container>
    </footer>
  );
}
