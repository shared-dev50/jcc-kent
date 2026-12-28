import { StatusBadge } from "@/components/ui/StatusBadge";

interface GetInvolvedFormProps {
  involvementOptions: string[];
  contactEmail?: string;
}

export function GetInvolvedForm({
  involvementOptions,
  contactEmail,
}: GetInvolvedFormProps) {
  return (
    <div className="space-y-6 border border-stone-200 bg-[#faf8f5] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-2xl font-normal text-stone-950">
          Get Involved Form
        </h2>
        <StatusBadge label="Awaiting Configuration" tone="pending" />
      </div>

      <p className="text-sm leading-[1.75] text-stone-600">
        Online form submission is awaiting form provider configuration.
        {contactEmail ? (
          <>
            {" "}
            You can connect directly by emailing{" "}
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent("Get Involved at JCC Kent")}`}
              className="font-medium text-stone-900 underline decoration-stone-400 underline-offset-4 hover:decoration-stone-950"
            >
              {contactEmail}
            </a>
            .
          </>
        ) : null}
      </p>

      <form className="space-y-5">
        <fieldset disabled className="space-y-5 opacity-70">
          <legend className="sr-only">Get Involved Form (Awaiting Configuration)</legend>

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
                autoComplete="given-name"
                placeholder="First name"
                className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400"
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
                autoComplete="family-name"
                placeholder="Last name"
                className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400"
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
                autoComplete="email"
                placeholder="you@example.com"
                className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400"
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
                autoComplete="tel"
                placeholder="Phone number"
                className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone-700">
              Areas of Interest <span className="font-normal text-stone-500">(Select all that apply)</span>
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
                    className="flex items-center gap-2.5 border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800"
                  >
                    <input
                      id={optionId}
                      name="interests"
                      type="checkbox"
                      value={option}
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
              Message <span className="font-normal text-stone-500">(Optional)</span>
            </label>
            <textarea
              id="involved-message"
              name="message"
              rows={4}
              placeholder="Tell us a little about how you would like to connect"
              className="mt-2 block w-full border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400"
            />
          </div>

          <button
            type="submit"
            disabled
            aria-disabled="true"
            className="inline-flex cursor-not-allowed items-center gap-3 bg-stone-400 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white"
          >
            <span>Submit Inquiry</span>
          </button>
        </fieldset>
      </form>
    </div>
  );
}
