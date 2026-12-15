import type { Metadata, Viewport } from "next";
import { metadata as studioMetadata, viewport as studioViewport } from "next-sanity/studio";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  ...studioMetadata,
  title: "JCC Kent Studio",
};

export const viewport: Viewport = {
  ...studioViewport,
};

export default function StudioLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
