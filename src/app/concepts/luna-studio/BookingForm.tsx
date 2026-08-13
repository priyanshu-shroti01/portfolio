"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Sparkles } from "lucide-react";

const SERIF = "[font-family:var(--font-luna-serif),Georgia,serif]";

const LABEL =
  "mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#7a5f70]";

const FIELD =
  "block w-full min-h-[46px] rounded-xl border border-[#ddccc0] bg-[#fdfbf8] px-3.5 py-2.5 text-sm text-[#33222e] placeholder:text-[#a3919c] focus:border-[#b1596b] focus:outline-none focus:ring-2 focus:ring-[#b1596b]/30";

const SERVICE_GROUPS: ReadonlyArray<{
  label: string;
  options: readonly string[];
}> = [
  {
    label: "Hair",
    options: [
      "Signature Cut & Finish",
      "Luxe Blowout & Style",
      "Curl Cut & Definition",
      "Bridal & Event Styling",
    ],
  },
  {
    label: "Color",
    options: [
      "Dimensional Balayage",
      "Full Foil Highlight",
      "Root Retouch",
      "Glaze & Gloss",
      "Color Correction Consult",
    ],
  },
  {
    label: "Treatments",
    options: [
      "Keratin Smoothing",
      "Bond-Repair Ritual",
      "Scalp Renewal & Massage",
      "Deep-Conditioning Masque",
    ],
  },
  {
    label: "Beauty",
    options: [
      "Brow Shaping & Tint",
      "Lash Lift & Tint",
      "Signature Event Makeup",
      "Radiance Facial",
    ],
  },
];

interface BookingFormState {
  service: string;
  date: string;
  name: string;
  phone: string;
}

const INITIAL_STATE: BookingFormState = {
  service: "",
  date: "",
  name: "",
  phone: "",
};

export function BookingForm() {
  const [form, setForm] = useState<BookingFormState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleReset = (): void => {
    setForm(INITIAL_STATE);
    setSubmitted(false);
  };

  const cardClass =
    "rounded-3xl border border-[#e6d8ca] bg-white p-6 sm:p-8 shadow-[0_24px_70px_-38px_rgba(51,34,46,0.35)]";

  if (submitted) {
    const firstName = form.name.trim().split(" ")[0];
    return (
      <div role="status" className={`${cardClass} flex min-h-[430px] flex-col justify-center`}>
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#f3dcd6] text-[#9d4a5c]">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className={`${SERIF} mt-5 text-3xl text-[#33222e]`}>
          Consider it penciled in{firstName ? `, ${firstName}` : ""}.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#5c4a55]">
          On the live version of this site, our front desk would call to confirm
          your {form.service ? form.service.toLowerCase() : "appointment"}
          {form.date ? ` for ${form.date}` : ""} within the hour.
        </p>
        <p className="mt-3 rounded-xl bg-[#faf4ee] px-4 py-3 text-xs leading-relaxed text-[#7a6572]">
          A gentle note: Luna Studio is a fictional design concept, so no data
          was sent or stored — your details never left this page.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex min-h-[46px] w-fit items-center justify-center rounded-full border border-[#33222e]/25 px-6 text-sm font-medium text-[#33222e] transition-colors hover:border-[#9d4a5c] hover:text-[#9d4a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9d4a5c]"
        >
          Request another time
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cardClass} noValidate={false}>
      <h3 className={`${SERIF} text-3xl text-[#33222e]`}>Request an appointment</h3>
      <p className="mt-2 text-sm text-[#7a6572]">
        Tell us what you&apos;re dreaming of — we&apos;ll confirm by phone.
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="luna-service" className={LABEL}>
            Service
          </label>
          <select
            id="luna-service"
            name="service"
            required
            value={form.service}
            onChange={handleChange}
            className={FIELD}
          >
            <option value="" disabled>
              Select a service…
            </option>
            {SERVICE_GROUPS.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="luna-date" className={LABEL}>
            Preferred date
          </label>
          <input
            id="luna-date"
            name="date"
            type="date"
            required
            value={form.date}
            onChange={handleChange}
            className={FIELD}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="luna-name" className={LABEL}>
              Your name
            </label>
            <input
              id="luna-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Alexandra Reyes"
              value={form.name}
              onChange={handleChange}
              className={FIELD}
            />
          </div>
          <div>
            <label htmlFor="luna-phone" className={LABEL}>
              Phone
            </label>
            <input
              id="luna-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="(555) 014-7726"
              value={form.phone}
              onChange={handleChange}
              className={FIELD}
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-[#33222e] px-7 text-sm font-medium tracking-wide text-[#faf6f1] transition-colors hover:bg-[#4a3448] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9d4a5c]"
      >
        Request appointment
      </button>
      <p className="mt-3 text-center text-xs text-[#a3919c]">
        Concept demo only — submitting won&apos;t send or store any data.
      </p>
    </form>
  );
}
