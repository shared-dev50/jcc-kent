import { StatusBadge } from "@/components/ui/StatusBadge";

interface PrayerRequestFormProps {
  contactEmail?: string;
}

export function PrayerRequestForm({ contactEmail }: PrayerRequestFormProps) {
  return (
    <div className="space-y-6 border border-stone-200 bg-[#faf8f5] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-2xl font-normal text-stone-950">
          Share a Prayer Request
        </h2>
        <StatusBadge label="Awaiting Activation" tone="pending" />
      </div>

      <p className="text-sm leading-[1.75] text-stone-600">
        Online prayer form submission is currently awaiting email/form
        integration activation.
        {contactEmail ? (
          <>
            {" "}
            Please send your prayer request directly to{" "}
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent("Prayer Request")}`}
              className="font-medium text-stone-900 underline decoration-stone-400 underline-offset-4 hover:decoration-stone-950"
            >
              {contactEmail}
            </a>{" "}
            in the meantime.
          </>
        ) : null}
      </p>

      <form className="space-y-5">
        <fieldset disabled className="space-y-5 opacity-70">
          <legend className="sr-only">Prayer Request Form (Awaiting Activation)</legend>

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
              autoComplete="name"
              placeholder="Your name"
              className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400"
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
              autoComplete="email"
              placeholder="you@example.com"
              className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400"
            />
          </div>

          <div>
            <label
              htmlFor="prayer-message"
              className="block text-xs font-medium uppercase tracking-[0.14em] text-stone-700"
            >
              Prayer Request <span className="font-normal text-stone-500">(Optional)</span>
            </label>
            <textarea
              id="prayer-message"
              name="message"
              rows={4}
              placeholder="Share how our intercessory team can pray with you"
              className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400"
            />
          </div>

          <button
            type="submit"
            disabled
            aria-disabled="true"
            className="inline-flex cursor-not-allowed items-center gap-3 bg-stone-400 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white"
          >
            <span>Send Prayer Request</span>
          </button>
        </fieldset>
      </form>
    </div>
  );
}
