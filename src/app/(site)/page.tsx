import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { EventsShowcase } from "@/components/events/EventsShowcase";
import { HeroVideo } from "@/components/home/HeroVideo";
import { Container } from "@/components/layout/Container";
import { MinistriesCarousel } from "@/components/ministries/MinistriesCarousel";
import { getHomePageData, getSiteSettings } from "@/lib/homepage-data";
import { getAllEvents, getAllMinistries } from "@/lib/site-content";

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHomePageData();
  return {
    title: home.seoTitle,
    description: home.seoDescription,
  };
}

export default async function HomePage() {
  const [home, settings, ministries, events] = await Promise.all([
    getHomePageData(),
    getSiteSettings(),
    getAllMinistries(),
    getAllEvents(),
  ]);

  return (
    <>
      <HeroVideo slide={home.heroSlides[0]} />

      <section id="welcome" className="bg-white py-20 sm:py-28 lg:py-32">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-6">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                Our Heartbeat
              </p>
              <h2 className="font-serif text-4xl font-normal leading-[1.12] tracking-tight text-stone-950 sm:text-5xl">
                {home.welcome.heading}
              </h2>
              <div className="h-px w-14 bg-stone-300" aria-hidden="true" />
              <p className="max-w-xl text-base leading-[1.85] text-stone-700 sm:text-lg">
                {home.welcome.body}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-100 sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src={home.welcome.image.url}
                  alt={home.welcome.image.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="ministries"
        className="border-y border-stone-200/80 bg-[#f6f3ee] py-20 sm:py-28 lg:py-32"
      >
        <Container>
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
              Ministries
            </p>
            <h2 className="font-serif text-4xl font-normal leading-[1.12] tracking-tight text-stone-950 sm:text-5xl">
              Explore Our Church Ministries
            </h2>
          </div>

          <div className="mt-12">
            <MinistriesCarousel ministries={ministries} headingLevel="h3" />
          </div>
        </Container>
      </section>

      <section
        id="pastor"
        className="relative flex min-h-[38rem] items-end overflow-hidden bg-white pb-16 pt-64 sm:pb-24 sm:pt-72 lg:min-h-[48rem] lg:items-center lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-[12%_top] bg-no-repeat lg:bg-left-top"
          style={{ backgroundImage: "url('/images/leadership/steve1.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,transparent_20%,rgba(255,255,255,0.82)_33%,rgba(255,255,255,0.92)_56%,rgba(255,255,255,0.95)_100%)] lg:bg-[linear-gradient(to_right,transparent_0%,transparent_34%,rgba(255,255,255,0.76)_50%,rgba(255,255,255,0.90)_72%,rgba(255,255,255,0.92)_100%)]"
        />
        <Container className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="max-w-xl space-y-6 lg:col-span-7 lg:col-start-6 lg:ml-auto">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                From the Lead Pastor
              </p>
              <h2 className="font-serif text-4xl font-normal leading-[1.12] tracking-tight text-stone-950 sm:text-5xl">
                {home.pastorWelcome.heading}
              </h2>
              <div className="h-px w-14 bg-stone-300" aria-hidden="true" />
              <p className="text-base leading-[1.9] text-stone-700 sm:text-lg">
                {home.pastorWelcome.body}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="events"
        className="border-t border-stone-200/80 bg-[#f6f3ee] py-20 sm:py-28 lg:py-32"
      >
        <Container>
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
              Gatherings
            </p>
            <h2 className="font-serif text-4xl font-normal leading-[1.12] tracking-tight text-stone-950 sm:text-5xl">
              Our Events
            </h2>
          </div>
        </Container>

        <div className="mx-auto mt-12 w-full max-w-[92rem] px-1.5 sm:px-3 lg:px-7">
          <EventsShowcase events={events} />
        </div>
      </section>

      <section
        id="foundations"
        aria-label="Church life, vision, and faith"
        className="border-y border-stone-200/80 bg-[#faf8f5] py-20 sm:py-24"
      >
        <Container>
          <div className="grid divide-y divide-stone-200 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {home.featurePanels.map((panel) => (
              <div
                key={panel.id}
                className="flex flex-col justify-between py-8 first:pt-0 last:pb-0 lg:px-10 lg:py-4 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="space-y-4">
                  <h2 className="font-serif text-3xl font-normal tracking-tight text-stone-950">
                    {panel.title}
                  </h2>
                  <p className="text-sm leading-[1.8] text-stone-700 sm:text-base">
                    {panel.description}
                  </p>
                </div>

                {panel.href ? (
                  <div className="mt-6">
                    <Link
                      href={panel.href}
                      className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-900 underline decoration-stone-400 underline-offset-4 transition-colors hover:decoration-stone-900"
                    >
                      <span>Learn more</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="connect"
        className="bg-[#1c1a17] py-20 text-stone-100 sm:py-28 lg:py-32"
      >
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="space-y-6 lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#c7a77b]">
                Join us every Sunday
              </p>
              <h2 className="font-serif text-4xl font-normal leading-[1.1] tracking-tight text-white sm:text-5xl">
                {home.closingCta.heading}
              </h2>
              <p className="max-w-xl text-base leading-[1.85] text-stone-300">
                {home.closingCta.body}
              </p>
            </div>

            <div className="space-y-6 border-t border-stone-800 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <div className="space-y-2 text-sm text-stone-300">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-stone-500">
                  Kent, Washington
                </p>
                {settings.addresses.map((address) => (
                  <p key={address}>{address}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={home.closingCta.primaryCtaHref}
                  className="inline-flex items-center gap-3 bg-white px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-stone-950 transition-colors hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <span>{home.closingCta.primaryCtaLabel}</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
                {settings.email ? (
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-sm text-stone-300 underline decoration-stone-600 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                  >
                    {settings.email}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
