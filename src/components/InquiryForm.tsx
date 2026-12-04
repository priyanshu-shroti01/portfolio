"use client";

import { useId, useState, type FormEvent } from "react";
import { PROJECT_TYPES } from "@/data/clients";
import { SITE } from "@/data/site";

type Fields = {
  name: string;
  email: string;
  type: string;
  website: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", email: "", type: PROJECT_TYPES[0], website: "", message: "" };

const inputClass =
  "mt-1.5 block w-full rounded-md border border-line-strong bg-bg px-3 py-2.5 text-base text-ink placeholder:text-ink-3 focus-visible:border-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink/40 aria-[invalid=true]:border-danger";

function compose(f: Fields) {
  return [
    `Name: ${f.name}`,
    `Email: ${f.email}`,
    `Project: ${f.type}`,
    ...(f.website ? [`Company or website: ${f.website}`] : []),
    "",
    f.message,
  ].join("\n");
}

/**
 * Inquiry form without a backend: it checks the fields, then opens the
 * visitor's email app with the message filled in. A copy button covers
 * visitors with no email app set up.
 */
export function InquiryForm() {
  const uid = useId();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "opened" | "copied">("idle");

  const id = (name: keyof Fields) => `${uid}-${name}`;

  const update = (name: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [name]: e.target.value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  };

  const validate = () => {
    const next: Errors = {};
    if (!fields.name.trim()) next.name = "Add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = "Add an email address I can reply to.";
    if (fields.message.trim().length < 20) next.message = "Add a few sentences about the project (at least 20 characters).";
    setErrors(next);
    const first = (Object.keys(next) as (keyof Fields)[])[0];
    if (first) document.getElementById(id(first))?.focus();
    return !first;
  };

  const subject = () => `Project inquiry: ${fields.type}`;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(compose(fields))}`;
    setStatus("opened");
  };

  const copy = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(`To: ${SITE.email}\nSubject: ${subject()}\n\n${compose(fields)}`);
      setStatus("copied");
    } catch {
      setStatus("idle");
    }
  };

  const error = (name: keyof Fields) =>
    errors[name] ? (
      <p id={`${id(name)}-error`} className="mt-1.5 text-sm text-danger">
        {errors[name]}
      </p>
    ) : null;

  const describedBy = (name: keyof Fields) => (errors[name] ? `${id(name)}-error` : undefined);

  return (
    <form noValidate onSubmit={submit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className="text-sm font-medium">
            Your name
          </label>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            className={inputClass}
            value={fields.name}
            onChange={update("name")}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            required
          />
          {error("name")}
        </div>
        <div>
          <label htmlFor={id("email")} className="text-sm font-medium">
            Email
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            className={inputClass}
            value={fields.email}
            onChange={update("email")}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            required
          />
          {error("email")}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("type")} className="text-sm font-medium">
            What do you need?
          </label>
          <select id={id("type")} name="type" className={inputClass} value={fields.type} onChange={update("type")}>
            {PROJECT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={id("website")} className="text-sm font-medium">
            Company or website <span className="font-normal text-ink-3">(optional)</span>
          </label>
          <input
            id={id("website")}
            name="website"
            autoComplete="organization"
            className={inputClass}
            value={fields.website}
            onChange={update("website")}
          />
        </div>
      </div>

      <div>
        <label htmlFor={id("message")} className="text-sm font-medium">
          About the project
        </label>
        <p id={`${id("message")}-hint`} className="mt-0.5 text-sm text-ink-3">
          What it should do, who uses it, and anything already in place.
        </p>
        <textarea
          id={id("message")}
          name="message"
          rows={5}
          className={inputClass}
          value={fields.message}
          onChange={update("message")}
          aria-invalid={!!errors.message}
          aria-describedby={[`${id("message")}-hint`, describedBy("message")].filter(Boolean).join(" ")}
          required
        />
        {error("message")}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn-primary">
          Send by email
        </button>
        <button type="button" onClick={copy} className="btn-secondary">
          Copy the message instead
        </button>
      </div>
      <p className="text-sm text-ink-3">
        Sending opens your email app with the message filled in, addressed to {SITE.email}. Nothing is stored on this site.
      </p>
      <p role="status" aria-live="polite" className="text-sm font-medium text-accent-ink empty:hidden">
        {status === "opened" && "Your email app should now be open with the message ready to send."}
        {status === "copied" && `Copied. Paste it into an email to ${SITE.email}.`}
      </p>
    </form>
  );
}
