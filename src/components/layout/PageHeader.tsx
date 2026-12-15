import type { ReactNode } from "react";

import { Container } from "./Container";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, lead, children }: PageHeaderProps) {
  return (
    <section className="border-b border-stone-200/80 bg-[#faf8f5] py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8c6a3f]">
            {eyebrow}
          </p>
          <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-stone-950 sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {lead ? (
            <p className="max-w-2xl text-base leading-[1.8] text-stone-700 sm:text-lg">
              {lead}
            </p>
          ) : null}
          {children}
        </div>
      </Container>
    </section>
  );
}
