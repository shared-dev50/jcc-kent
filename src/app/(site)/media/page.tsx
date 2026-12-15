import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { getSermons, VERIFIED_GALLERY_PHOTOS } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Media & Gallery",
  description:
    "Photography and church media from Jubilee Covenant Ministries in Kent, Washington.",
};

export default async function MediaPage() {
  const sermons = await getSermons();

  return (
    <>
      <PageHeader eyebrow="Church Media" title="Media & Gallery" />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
              Sermons &amp; Recordings
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-tight text-stone-950 sm:text-4xl">
              Sermon Resources
            </h2>

            {sermons.length === 0 ? (
              <p className="text-base leading-[1.85] text-stone-700">
                Sermon audio and video recordings are not currently published on
                this page.
              </p>
            ) : null}
          </div>

          {sermons.length > 0 ? (
            <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {sermons.map((sermon) => (
                <article key={sermon.id} className="flex flex-col space-y-3">
                  {sermon.thumbnail ? (
                    <div className="relative aspect-video w-full overflow-hidden bg-stone-100">
                      <Image
                        src={sermon.thumbnail.url}
                        alt={sermon.thumbnail.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center"
                      />
                    </div>
                  ) : null}
                  <p className="text-xs uppercase tracking-[0.16em] text-[#8c6a3f]">
                    {sermon.date}
                    {sermon.speaker ? ` · ${sermon.speaker}` : ""}
                  </p>
                  <h3 className="font-serif text-2xl font-normal text-stone-950">
                    {sermon.title}
                  </h3>
                  {sermon.summary ? (
                    <p className="text-sm leading-[1.8] text-stone-700">
                      {sermon.summary}
                    </p>
                  ) : null}
                  <div className="flex flex-wrap gap-4 pt-1 text-xs font-medium uppercase tracking-[0.16em]">
                    {sermon.videoUrl ? (
                      <a
                        href={sermon.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-stone-900 underline decoration-stone-400 underline-offset-4 hover:decoration-stone-950"
                      >
                        Watch Video
                      </a>
                    ) : null}
                    {sermon.audioUrl ? (
                      <a
                        href={sermon.audioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-stone-900 underline decoration-stone-400 underline-offset-4 hover:decoration-stone-950"
                      >
                        Listen
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </Container>
      </section>

      <section className="border-t border-stone-200/80 bg-[#f6f3ee] py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
              Photography
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-tight text-stone-950 sm:text-4xl">
              Gallery
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_GALLERY_PHOTOS.map((photo, index) => (
              <div
                key={photo.url}
                className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200"
              >
                <Image
                  src={photo.url}
                  alt={photo.alt}
                  fill
                  priority={index < 3}
                  loading={index < 3 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-stone-300/70 pt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 underline decoration-stone-400 underline-offset-4 transition-colors hover:decoration-stone-950"
            >
              <span>Connect With Us</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
