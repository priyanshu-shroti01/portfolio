"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface ReservationState {
  date: string;
  time: string;
  party: string;
  name: string;
  phone: string;
}

const INITIAL_STATE: ReservationState = {
  date: "",
  time: "6:30 PM",
  party: "2 guests",
  name: "",
  phone: "",
};

const TIME_SLOTS: string[] = [
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
];

const PARTY_SIZES: string[] = [
  "2 guests",
  "3 guests",
  "4 guests",
  "5 guests",
  "6 guests",
  "7+ guests",
];

const MONTHS: string[] = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatDate(iso: string): string {
  const parts = iso.split("-").map(Number);
  const y = parts[0];
  const m = parts[1];
  const d = parts[2];
  if (!y || !m || !d || m < 1 || m > 12) return iso;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

const labelClass =
  "mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a89a88]";
const fieldClass =
  "h-12 w-full rounded-lg border border-[#f5efe6]/15 bg-[#120d0a] px-4 text-sm text-[#f5efe6] placeholder:text-[#f5efe6]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8763a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f1712] [color-scheme:dark]";

export default function ReserveForm() {
  const [form, setForm] = useState<ReservationState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleReset = (): void => {
    setForm(INITIAL_STATE);
    setSubmitted(false);
  };

  return (
    <div className="rounded-2xl border border-[#f5efe6]/10 bg-[#1f1712] p-6 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)] sm:p-8">
      <div aria-live="polite">
        {submitted ? (
          <div className="flex min-h-[380px] flex-col items-start justify-center">
            <CheckCircle2 aria-hidden="true" className="h-9 w-9 text-[#e8763a]" />
            <h3 className="mt-4 text-2xl text-[#f5efe6] [font-family:var(--font-fraunces),Georgia,serif]">
              Consider the table held.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#cfc4b4]">
              {form.party} · {formatDate(form.date)} · {form.time}
              {form.name ? ` · for ${form.name}` : ""}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#a89a88]">
              A gentle note: this is a design concept, so no reservation was made
              and none of your details were sent or stored anywhere. On a live
              site, this form would hand off to a booking platform like OpenTable
              or Resy and text you a confirmation.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex min-h-[44px] items-center rounded-full border border-[#f5efe6]/20 px-6 text-sm font-semibold text-[#f5efe6] transition-colors hover:border-[#e8763a] hover:text-[#f2a35c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8763a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f1712]"
            >
              Start another request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="res-date" className={labelClass}>
                  Date
                </label>
                <input
                  id="res-date"
                  name="date"
                  type="date"
                  required
                  value={form.date}
                  onChange={handleChange}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="res-time" className={labelClass}>
                  Time
                </label>
                <select
                  id="res-time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  className={fieldClass}
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="res-party" className={labelClass}>
                  Party size
                </label>
                <select
                  id="res-party"
                  name="party"
                  value={form.party}
                  onChange={handleChange}
                  className={fieldClass}
                >
                  {PARTY_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="res-phone" className={labelClass}>
                  Phone
                </label>
                <input
                  id="res-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  placeholder="(555) 014-2214"
                  value={form.phone}
                  onChange={handleChange}
                  className={fieldClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="res-name" className={labelClass}>
                  Name
                </label>
                <input
                  id="res-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="First and last name"
                  value={form.name}
                  onChange={handleChange}
                  className={fieldClass}
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-7 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#e8763a] px-8 text-sm font-bold tracking-wide text-[#1a0f08] transition-colors hover:bg-[#f2a35c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5efe6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f1712]"
            >
              Request a Table
            </button>
            <p className="mt-4 text-xs leading-relaxed text-[#a89a88]">
              Demo form — nothing is sent or stored. For a real client, a live
              booking integration (OpenTable, Resy, or Tock) would be wired in
              here.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
