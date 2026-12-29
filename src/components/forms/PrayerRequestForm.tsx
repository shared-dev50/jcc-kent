"use client";

import { useEffect, useRef, useState } from "react";

interface PrayerRequestFormProps {
  contactEmail?: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function PrayerRequestForm({ contactEmail }: PrayerRequestFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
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
          kind: "prayer-request",
          name,
          email,
          message,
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
            "We could not send your prayer request right now. Please try again later.",
        });
        return;
      }

      setName("");
      setEmail("");
      setMessage("");
      formStartedAtRef.current = Date.now();
      setSubmitState({
        status: "success",
        message:
          payload.message ||
          "Thank you. Your prayer request has been sent to our team.",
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
    <div className="space-y-6 border border-stone-200 bg-[#faf8f5] p-6 sm:p-8">
      <div className="space-y-2">
        <h2 className="font-serif text-2xl font-normal text-stone-950">
          Share a Prayer Request
        </h2>
        {contactEmail ? (
          <p className="text-sm leading-[1.75] text-stone-600">
            Submit your request below or reach us directly at{" "}
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent("Prayer Request")}`}
              className="font-medium text-stone-900 underline decoration-stone-400 underline-offset-4 hover:decoration-stone-950"
            >
              {contactEmail}
            </a>
            .
          </p>
        ) : null}
      </div>

      {submitState.status === "success" ? (
        <div
          role="status"
          className="border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
        >
          {submitState.message}
        </div>
      ) : null}

      {submitState.status === "error" ? (
        <div
          role="alert"
          className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          {submitState.message}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="prayer-website">Website</label>
          <input
            id="prayer-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="prayer-name"
            className="block text-xs font-medium uppercase tracking-[0.14em] text-stone-700"
          >
            Name <span className="text-[#8c6a3f]">*</span>
          </label>
          <input
            id="prayer-name"
            name="name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Your name"
            value={name}
            disabled={isSubmitting}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8c6a3f] focus:outline-none disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="prayer-email"
            className="block text-xs font-medium uppercase tracking-[0.14em] text-stone-700"
          >
            Email <span className="text-[#8c6a3f]">*</span>
          </label>
          <input
            id="prayer-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            disabled={isSubmitting}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8c6a3f] focus:outline-none disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="prayer-message"
            className="block text-xs font-medium uppercase tracking-[0.14em] text-stone-700"
          >
            Prayer Request{" "}
            <span className="font-normal text-stone-500">(Optional)</span>
          </label>
          <textarea
            id="prayer-message"
            name="message"
            rows={4}
            maxLength={3000}
            placeholder="Share how our intercessory team can pray with you"
            value={message}
            disabled={isSubmitting}
            onChange={(event) => setMessage(event.target.value)}
            className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8c6a3f] focus:outline-none disabled:opacity-60"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-3 bg-stone-950 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#8c6a3f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900 disabled:cursor-not-allowed disabled:bg-stone-400"
        >
          <span>{isSubmitting ? "Sending..." : "Send Prayer Request"}</span>
        </button>
      </form>
    </div>
  );
}
