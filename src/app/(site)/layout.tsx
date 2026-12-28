import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getSiteSettings } from "@/lib/homepage-data";
import { getAllMinistries } from "@/lib/site-content";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [settings, ministries] = await Promise.all([
    getSiteSettings(),
    getAllMinistries(),
  ]);

  const headerMinistries = ministries
    .filter((m) => m.hasDetailPage)
    .map((m) => ({ title: m.title, slug: m.slug }));

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader settings={settings} ministries={headerMinistries} />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} />
    </div>
  );
}
