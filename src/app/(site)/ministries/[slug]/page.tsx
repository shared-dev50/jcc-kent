import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  FALLBACK_MINISTRIES,
  getAllMinistries,
  getMinistryBySlug,
} from "@/lib/site-content";

interface MinistryDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const ministries = await getAllMinistries();
  const source = ministries.length > 0 ? ministries : FALLBACK_MINISTRIES;
  return source.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: MinistryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const ministry = await getMinistryBySlug(slug);
  if (!ministry) {
    return { title: "Ministry Not Found" };
  }
  return {
    title: ministry.title,
    description: ministry.summary || `${ministry.title} at Jubilee Covenant Ministries.`,
  };
}

export default async function MinistryDetailPage({
  params,
}: MinistryDetailPageProps) {
  const { slug } = await params;
  const ministry = await getMinistryBySlug(slug);

  if (!ministry) {
    notFound();
  }

  const hasDetailedContent =
    ministry.paragraphs.length > 0 ||
    Boolean(ministry.values && ministry.values.length > 0) ||
    Boolean(ministry.meetingSchedule) ||
    Boolean(ministry.footerNote);

  return (
    <>
      <PageHeader
        eyebrow={ministry.subtitle || "Ministry"}
        title={ministry.title}
        lead={ministry.leaders}
      >
        <div className="pt-2">
          <Link
            href="/ministries"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-600 transition-colors hover:text-stone-950"
          >
            <span aria-hidden="true">&larr;</span>
            <span>All Ministries</span>
          </Link>
        </div>
      </PageHeader>

      <section className="bg-white py-20 sm:py-28">
        <Container>
          {hasDetailedContent ? (
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="space-y-6 lg:col-span-7">
                {ministry.paragraphs.map((paragraph, index) => (
                  <p
                    key={`ministry-p-${index}`}
                    className={
                      index === 0
                        ? "text-lg leading-[1.85] text-stone-800"
                        : "text-base leading-[1.85] text-stone-700"
                    }
                  >
                    {paragraph}
                  </p>
                ))}

                {ministry.values && ministry.values.length > 0 ? (
                  <div className="space-y-4 border-t border-stone-200 pt-8">
                    <h2 className="font-serif text-2xl font-normal text-stone-950">
                      Our Values
                    </h2>
                    <dl className="divide-y divide-stone-200 border-y border-stone-200">
                      {ministry.values.map((item) => (
                        <div key={item.label} className="py-4">
                          <dt className="text-xs font-medium uppercase tracking-[0.16em] text-[#8c6a3f]">
                            {item.label}
                          </dt>
                          <dd className="mt-1.5 text-sm leading-[1.8] text-stone-700 sm:text-base">
                            {item.text}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ) : null}

                {ministry.meetingSchedule ? (
                  <p className="border-l-2 border-[#8c6a3f] pl-4 text-sm text-stone-700">
                    {ministry.meetingSchedule}
                  </p>
                ) : null}

                {ministry.footerNote ? (
                  <p className="border-t border-stone-200 pt-6 text-sm font-medium text-stone-800">
                    {ministry.footerNote}
                  </p>
                ) : null}

                <div className="flex flex-wrap gap-4 pt-6">
                  <Link
                    href="/get-involved"
                    className="inline-flex items-center gap-3 bg-stone-950 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-stone-800"
                  >
                    <span>Get Involved</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 border border-stone-300 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 transition-colors hover:border-stone-900"
                  >
                    <span>Contact Us</span>
                  </Link>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                  <Image
                    src={ministry.image.url}
                    alt={ministry.image.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>

                {ministry.secondaryImage ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                    <Image
                      src={ministry.secondaryImage.url}
                      alt={ministry.secondaryImage.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center"
                    />
                  </div>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-4xl space-y-10">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                <Image
                  src={ministry.image.url}
                  alt={ministry.image.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover object-center"
                />
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/get-involved"
                  className="inline-flex items-center gap-3 bg-stone-950 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-stone-800"
                >
                  <span>Get Involved</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 border border-stone-300 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 transition-colors hover:border-stone-900"
                >
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
