"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

export const SERVICE_OPTIONS = [
  "Roof Repair",
  "Roof Replacement",
  "Storm Damage Restoration",
  "Gutter Systems",
  "Roof Inspection",
  "Commercial Roofing",
  "Not sure yet",
] as const;

const inputClass =
  "w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40";

const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

const submitClass =
  "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500";

function DemoSuccess({
  name,
  onReset,
}: {
  name: string;
  onReset: () => void;
}) {
  const firstName = name.trim().split(" ")[0];
  return (
    <div
      role="status"
      className="flex flex-col items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-5"
    >
      <div className="flex items-center gap-2.5">
        <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
        <p className="text-base font-semibold text-slate-900">
          {firstName ? `Thanks, ${firstName}!` : "Thanks!"} Request received.
        </p>
      </div>
      <p className="text-sm leading-relaxed text-slate-600">
        Just so you know — this page is a design concept, so nothing was
        actually sent anywhere. On the live site, the Northstar team would call
        you back within one business day to schedule your free inspection.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
      >
        Reset the demo form
      </button>
    </div>
  );
}

interface MiniQuoteState {
  name: string;
  phone: string;
  service: string;
}

const MINI_INITIAL: MiniQuoteState = { name: "", phone: "", service: "" };

export function MiniQuoteForm() {
  const [form, setForm] = useState<MiniQuoteState>(MINI_INITIAL);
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

  if (submitted) {
    return (
      <DemoSuccess
        name={form.name}
        onReset={() => {
          setForm(MINI_INITIAL);
          setSubmitted(false);
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-4">
        <div>
          <label htmlFor="mini-name" className={labelClass}>
            Full name
          </label>
          <input
            id="mini-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Jordan Avery"
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="mini-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="mini-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="(555) 012-0000"
            value={form.phone}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="mini-service" className={labelClass}>
            What do you need?
          </label>
          <select
            id="mini-service"
            name="service"
            required
            value={form.service}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className={submitClass}>
          Request my free quote
        </button>
        <p className="text-center text-xs leading-relaxed text-slate-500">
          No obligation, no pressure. Demo form — nothing is sent.
        </p>
      </div>
    </form>
  );
}

interface FullQuoteState {
  name: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  message: string;
}

const FULL_INITIAL: FullQuoteState = {
  name: "",
  phone: "",
  email: "",
  address: "",
  service: "",
  message: "",
};

export function FullQuoteForm() {
  const [form, setForm] = useState<FullQuoteState>(FULL_INITIAL);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ): void => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <DemoSuccess
        name={form.name}
        onReset={() => {
          setForm(FULL_INITIAL);
          setSubmitted(false);
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className={labelClass}>
            Full name
          </label>
          <input
            id="quote-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Jordan Avery"
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="quote-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="(555) 012-0000"
            value={form.phone}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="quote-email" className={labelClass}>
            Email
          </label>
          <input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="quote-address" className={labelClass}>
            Property address
          </label>
          <input
            id="quote-address"
            name="address"
            type="text"
            autoComplete="street-address"
            placeholder="1200 Maplebend Dr, Plano, TX"
            value={form.address}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="quote-service" className={labelClass}>
            Service type
          </label>
          <select
            id="quote-service"
            name="service"
            required
            value={form.service}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="quote-message" className={labelClass}>
            Tell us about your roof{" "}
            <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <textarea
            id="quote-message"
            name="message"
            rows={4}
            placeholder="Age of the roof, any leaks or missing shingles, recent hail…"
            value={form.message}
            onChange={handleChange}
            className={`${inputClass} resize-y`}
          />
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className={submitClass}>
            Send my quote request
          </button>
          <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">
            Concept demo only — submitting shows a preview state and no data
            leaves your browser.
          </p>
        </div>
      </div>
    </form>
  );
}
