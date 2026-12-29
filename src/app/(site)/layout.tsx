import type { ReactNode } from "react";

import { NewsletterSection } from "@/components/layout/NewsletterSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getSiteSettings } from "@/lib/homepage-data";
import { getAllEvents, getAllMinistries } from "@/lib/site-content";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [settings, ministries, events] = await Promise.all([
    getSiteSettings(),
    getAllMinistries(),
    getAllEvents(),
  ]);

  const headerMinistries = ministries.map((m) => ({
    title: m.title,
    slug: m.slug,
  }));

  const headerEvents = events.map((e) => ({
    title: e.title,
    slug: e.slug,
    externalUrl: e.externalUrl,
  }));

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        settings={settings}
        ministries={headerMinistries}
        events={headerEvents}
      />
      <main className="flex-1">{children}</main>
      <NewsletterSection />
      <SiteFooter settings={settings} />
    </div>
  );
}
