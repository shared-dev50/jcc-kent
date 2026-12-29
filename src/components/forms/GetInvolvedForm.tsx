"use client";

import { useEffect, useRef, useState } from "react";

interface GetInvolvedFormProps {
  involvementOptions: string[];
  contactEmail?: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function GetInvolvedForm({
  involvementOptions,
  contactEmail,
}: GetInvolvedFormProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const formStartedAtRef = useRef<number | null>(null);
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  function toggleInterest(option: string) {
    setInterests((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option],
    );
  }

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
          kind: "get-involved",
          firstName,
          lastName,
          email,
          mobile,
          interests,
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
            "We could not submit your inquiry right now. Please try again later.",
        });
        return;
      }

      setFirstName("");
      setLastName("");
      setEmail("");
      setMobile("");
      setInterests([]);
      setMessage("");
      formStartedAtRef.current = Date.now();
      setSubmitState({
        status: "success",
        message:
          payload.message ||
          "Thank you. Your Get Involved inquiry has been sent to our team.",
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
          Get Involved Form
        </h2>
        {contactEmail ? (
          <p className="text-sm leading-[1.75] text-stone-600">
            Complete the form below or email us directly at{" "}
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent("Get Involved at JCC Kent")}`}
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
          <label htmlFor="involved-website">Website</label>
          <input
            id="involved-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="involved-first-name"
              className="block text-xs font-medium uppercase tracking-[0.14em] text-stone-700"
            >
              First Name <span className="text-[#8c6a3f]">*</span>
            </label>
            <input
              id="involved-first-name"
              name="firstName"
              type="text"
              required
              maxLength={80}
              autoComplete="given-name"
              placeholder="First name"
              value={firstName}
              disabled={isSubmitting}
              onChange={(event) => setFirstName(event.target.value)}
              className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8c6a3f] focus:outline-none disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="involved-last-name"
              className="block text-xs font-medium uppercase tracking-[0.14em] text-stone-700"
            >
              Last Name <span className="text-[#8c6a3f]">*</span>
            </label>
            <input
              id="involved-last-name"
              name="lastName"
              type="text"
              required
              maxLength={80}
              autoComplete="family-name"
              placeholder="Last name"
              value={lastName}
              disabled={isSubmitting}
              onChange={(event) => setLastName(event.target.value)}
              className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8c6a3f] focus:outline-none disabled:opacity-60"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="involved-email"
              className="block text-xs font-medium uppercase tracking-[0.14em] text-stone-700"
            >
              Email <span className="text-[#8c6a3f]">*</span>
            </label>
            <input
              id="involved-email"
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
              htmlFor="involved-mobile"
              className="block text-xs font-medium uppercase tracking-[0.14em] text-stone-700"
            >
              Mobile Number
            </label>
            <input
              id="involved-mobile"
              name="mobile"
              type="tel"
              maxLength={30}
              autoComplete="tel"
              placeholder="Phone number"
              value={mobile}
              disabled={isSubmitting}
              onChange={(event) => setMobile(event.target.value)}
              className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#8c6a3f] focus:outline-none disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone-700">
            Areas of Interest{" "}
            <span className="font-normal text-stone-500">
              (Select all that apply)
            </span>
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {involvementOptions.map((option) => {
              const optionId = `interest-${option
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")}`;
              return (
                <label
                  key={option}
                  htmlFor={optionId}
                  className="flex cursor-pointer items-center gap-2.5 border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800"
                >
                  <input
                    id={optionId}
                    name="interests"
                    type="checkbox"
                    value={option}
                    checked={interests.includes(option)}
                    disabled={isSubmitting}
                    onChange={() => toggleInterest(option)}
                    className="h-4 w-4 border-stone-300 accent-[#8c6a3f]"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="involved-message"
            className="block text-xs font-medium uppercase tracking-[0.14em] text-stone-700"
          >
            Message{" "}
            <span className="font-normal text-stone-500">(Optional)</span>
          </label>
          <textarea
            id="involved-message"
            name="message"
            rows={4}
            maxLength={3000}
            placeholder="Tell us a little about how you would like to connect"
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
          <span>{isSubmitting ? "Submitting..." : "Submit Inquiry"}</span>
        </button>
      </form>
    </div>
  );
}
