import type { Metadata } from "next";
import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { getHomePageData } from "@/lib/homepage-data";
import { getAboutPageData } from "@/lib/site-content";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getAboutPageData();
  return {
    title: data.seoTitle,
    description: data.seoDescription,
  };
}

export default async function AboutPage() {
  const [data, home] = await Promise.all([
    getAboutPageData(),
    getHomePageData(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-stone-800 bg-stone-950 py-20 [clip-path:inset(0)] sm:py-28 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-20 z-0 h-[28rem] bg-cover bg-[35%_center] bg-no-repeat opacity-80 sm:h-[30rem] sm:bg-center motion-reduce:absolute motion-reduce:inset-0 motion-reduce:top-0 motion-reduce:h-full"
          style={{
            backgroundImage: "url('/images/hero/hero-church-family-3.jpg')",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-20 z-0 h-[28rem] bg-gradient-to-r from-stone-950/85 via-stone-950/65 to-stone-950/40 sm:h-[30rem] motion-reduce:absolute motion-reduce:inset-0 motion-reduce:top-0 motion-reduce:h-full"
        />
        <Container className="relative z-10">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#dfc092]">
              Who We Are
            </p>
            <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {data.introHeading}
            </h1>
            <nav
              aria-label="About page sections"
              className="flex flex-wrap gap-x-6 gap-y-2 pt-3 text-xs font-medium uppercase tracking-[0.16em] text-stone-200"
            >
              <a
                href="#mission"
                className="transition-colors hover:text-[#dfc092] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Mission
              </a>
              <a
                href="#vision"
                className="transition-colors hover:text-[#dfc092] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Vision
              </a>
              <a
                href="#statement-of-faith"
                className="transition-colors hover:text-[#dfc092] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                What We Believe
              </a>
              <a
                href="#pastor"
                className="transition-colors hover:text-[#dfc092] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Meet Our Pastor
              </a>
            </nav>
          </div>
        </Container>
      </section>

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
              <div className="space-y-5">
                {data.introParagraphs.map((paragraph, index) => (
                  <p
                    key={`intro-${index}`}
                    className={
                      index === 0
                        ? "max-w-xl text-base leading-[1.85] text-stone-800 sm:text-lg"
                        : "max-w-xl text-base leading-[1.85] text-stone-700"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-100 sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src={home.welcome.image.url}
                  alt={home.welcome.image.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="mission"
        className="border-y border-stone-200/80 bg-[#f6f3ee] py-20 sm:py-28"
      >
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-6">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                Our Purpose
              </p>
              <h2 className="font-serif text-3xl font-normal leading-[1.12] tracking-tight text-stone-950 sm:text-4xl">
                {data.missionHeading}
              </h2>
              <div className="h-px w-14 bg-stone-300" aria-hidden="true" />
              <div className="space-y-5 text-base leading-[1.85] text-stone-700">
                {data.missionParagraphs.map((paragraph, index) => (
                  <p key={`mission-${index}`}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div
              id="vision"
              className="space-y-6 border-t border-stone-300/70 pt-10 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0"
            >
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                Our Call to Action
              </p>
              <h2 className="font-serif text-3xl font-normal leading-[1.12] tracking-tight text-stone-950 sm:text-4xl">
                {data.visionHeading}
              </h2>
              <div className="h-px w-14 bg-stone-300" aria-hidden="true" />
              <p className="text-base leading-[1.85] text-stone-700">
                {data.visionIntro}
              </p>
              <ul className="divide-y divide-stone-300/70 border-y border-stone-300/70">
                {data.visionPillars.map((pillar, index) => (
                  <li
                    key={`pillar-${index}`}
                    className="flex items-baseline gap-4 py-3.5 text-sm leading-relaxed text-stone-800 sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-sm text-[#8c6a3f]"
                    >
                      ✓
                    </span>
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section id="statement-of-faith" className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-5 lg:col-span-4">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                Statement of Faith
              </p>
              <h2 className="font-serif text-3xl font-normal leading-[1.12] tracking-tight text-stone-950 sm:text-4xl">
                {data.beliefsHeading}
              </h2>
              <div className="h-px w-14 bg-stone-300" aria-hidden="true" />
              <p className="text-base leading-[1.85] text-stone-800">
                {data.statementOfFaithSummary}
              </p>
              <p className="text-sm leading-relaxed text-stone-600">
                {data.beliefsIntro}
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="divide-y divide-stone-200 border-t border-stone-200">
                {data.beliefs.map((statement, index) => (
                  <li
                    key={`belief-${index}`}
                    className="flex items-start gap-5 py-5"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#8c6a3f]"
                    />
                    <p className="text-sm leading-[1.85] text-stone-700 sm:text-base">
                      {statement}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="pastor"
        className="border-t border-stone-200/80 bg-[#faf8f5] py-20 sm:py-28"
      >
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-5">
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-stone-200">
                <Image
                  src="/images/leadership/pastor1.jpeg"
                  alt="Pastor Steve Ndegwa preaching at Jubilee Covenant Ministries"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[50%_15%]"
                />
              </div>
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-stone-200">
                <Image
                  src="/images/leadership/pastor2.jpeg"
                  alt="Pastor Steve Ndegwa ministering during worship at Jubilee Covenant Ministries"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[58%_10%]"
                />
              </div>
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-stone-200">
                <Image
                  src="/images/leadership/pastor3.jpeg"
                  alt="Pastor Steve Ndegwa speaking at Jubilee Covenant Ministries"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[46%_12%]"
                />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
                Leadership
              </p>
              <h2 className="font-serif text-3xl font-normal leading-[1.12] tracking-tight text-stone-950 sm:text-4xl">
                {data.pastorHeading}
              </h2>
              <div className="h-px w-14 bg-stone-300" aria-hidden="true" />
              <div className="space-y-5 text-base leading-[1.85] text-stone-700">
                {data.pastorParagraphs.map((paragraph, index) => (
                  <p key={`pastor-${index}`}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="get-involved"
        className="relative overflow-hidden border-t border-stone-800 bg-stone-950 py-24 [clip-path:inset(0)] sm:py-32 lg:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-[52%_20%] bg-no-repeat lg:fixed lg:inset-x-0 lg:bottom-0 lg:top-20 lg:bg-[50%_22%] motion-reduce:lg:absolute motion-reduce:lg:inset-0 motion-reduce:lg:top-0"
          style={{ backgroundImage: "url('/images/community/get-involved.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(12,10,9,0.72)_0%,rgba(12,10,9,0.56)_55%,rgba(12,10,9,0.40)_100%)] lg:fixed lg:inset-x-0 lg:bottom-0 lg:top-20 motion-reduce:lg:absolute motion-reduce:lg:inset-0 motion-reduce:lg:top-0"
        />
        <Container className="relative z-10">
          <div className="mx-auto flex max-w-2xl flex-col items-center space-y-6 text-center">
            <h2 className="font-serif text-4xl font-normal leading-[1.12] tracking-tight text-white sm:text-5xl">
              Get Involved
            </h2>
            <div className="h-px w-14 bg-[#dfc092]/70" aria-hidden="true" />
            <p className="text-base leading-[1.85] text-stone-100 sm:text-lg">
              To foster connection and growth, we host exciting home fellowships
              at various locations every week from 7 PM to 8:30 PM. Join us in
              one of the following areas: Kent, Renton, Federal Way,
              Fife-Tacoma, Auburn, Puyallup A &amp; B Areas and Snohomish
            </p>
            <div className="pt-2">
              <a
                href="https://jcckent.org/get-involved/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-stone-950 transition-colors hover:bg-[#8c6a3f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>GET INVOLVED TODAY</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
