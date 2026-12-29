"use client";

import { useEffect, useRef, useState } from "react";

import { Container } from "./Container";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const formStartedAtRef = useRef<number | null>(null);
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmittingRef.current) {
      return;
    }

    isSubmittingRef.current = true;
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/forms/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "newsletter",
          email,
          website,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        setSubmitState({
          status: "error",
          message:
            payload?.error ||
            "We could not complete your subscription right now. Please try again later.",
        });
        return;
      }

      setEmail("");
      formStartedAtRef.current = Date.now();
      setSubmitState({
        status: "success",
        message:
          payload.message ||
          "Thank you. Your email has been sent to join our subscribers list.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "A network error prevented your submission. Please try again later.",
      });
    } finally {
      isSubmittingRef.current = false;
    }
  }

  const isSubmitting = submitState.status === "submitting";

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-t border-stone-200 bg-[#f6f3ee] py-12 sm:py-14"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-lg space-y-1.5">
            <h2
              id="newsletter-heading"
              className="font-serif text-3xl font-normal tracking-tight text-stone-950"
            >
              Subscribe Our Newsletter
            </h2>
            <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
              Join our subscribers list to get the recent Jcc news.
            </p>
          </div>

          <div className="w-full max-w-lg space-y-3">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-3 sm:flex-row sm:items-stretch"
            >
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="newsletter-website">Website</label>
                <input
                  id="newsletter-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>

              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                placeholder="Enter your email address"
                value={email}
                disabled={isSubmitting}
                onChange={(event) => setEmail(event.target.value)}
                className="min-w-0 flex-1 border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8c6a3f] focus:outline-none disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex shrink-0 items-center justify-center bg-stone-950 px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#8c6a3f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900 disabled:cursor-not-allowed disabled:bg-stone-400"
              >
                <span>{isSubmitting ? "Submitting..." : "Subscribe"}</span>
              </button>
            </form>

            {submitState.status === "success" ? (
              <div
                role="status"
                className="border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900"
              >
                {submitState.message}
              </div>
            ) : null}

            {submitState.status === "error" ? (
              <div
                role="alert"
                className="border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-900"
              >
                {submitState.message}
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
