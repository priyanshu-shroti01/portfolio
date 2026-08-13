"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

const PROJECT_TYPES = [
  "Business Website",
  "Landing Page",
  "Web Application",
  "AI / LLM",
  "Automation",
  "Other",
] as const;

const BUDGETS = [
  "Under $500",
  "$500–$1,000",
  "$1,000–$2,500",
  "$2,500+",
] as const;

type FormState = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
};

const EMPTY: FormState = {
  name: "",
  email: "",
  company: "",
  projectType: PROJECT_TYPES[0],
  budget: "",
  message: "",
};

const inputClasses =
  "w-full rounded-xl border border-surface-border bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-faint transition-colors focus:border-accent-violet/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-violet/50";

/**
 * Backend-free enquiry form. Validates locally, then composes a mailto: link
 * with the enquiry pre-filled, plus a copy-to-clipboard fallback so no
 * submission can be silently lost. Swappable for a real endpoint later.
 */
export function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const set = (field: keyof FormState) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const composed = useMemo(() => {
    const lines = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      ...(form.company ? [`Company: ${form.company}`] : []),
      `Project type: ${form.projectType}`,
      ...(form.budget ? [`Budget: ${form.budget}`] : []),
      "",
      form.message,
    ];
    return lines.join("\n");
  }, [form]);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please use a valid email address.";
    if (form.message.trim().length < 10)
      next.message = "A sentence or two about the project helps me reply usefully.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`Project enquiry — ${form.projectType}`);
    const body = encodeURIComponent(composed);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const copyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${SITE.email}\nSubject: Project enquiry — ${form.projectType}\n\n${composed}`,
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the mailto path already covers this case */
    }
  };

  const field = (
    name: keyof FormState,
    label: string,
    element: React.ReactNode,
    required = false,
  ) => (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={`cf-${name}`}
        className="font-mono text-xs uppercase tracking-wider text-ink-muted"
      >
        {label}
        {required && <span className="text-accent-cyan"> *</span>}
      </label>
      {element}
      {errors[name] && (
        <p role="alert" className="text-xs text-red-400">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {field(
          "name",
          "Name",
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            className={cn(inputClasses, errors.name && "border-red-400/60")}
            placeholder="Your name"
          />,
          true,
        )}
        {field(
          "email",
          "Email",
          <input
            id="cf-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            className={cn(inputClasses, errors.email && "border-red-400/60")}
            placeholder="you@company.com"
          />,
          true,
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {field(
          "company",
          "Company",
          <input
            id="cf-company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={set("company")}
            className={inputClasses}
            placeholder="Optional"
          />,
        )}
        {field(
          "budget",
          "Budget",
          <select
            id="cf-budget"
            value={form.budget}
            onChange={set("budget")}
            className={cn(inputClasses, "appearance-none")}
          >
            <option value="">Not sure yet</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>,
        )}
      </div>

      {field(
        "projectType",
        "Project type",
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Project type">
          {PROJECT_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={form.projectType === t}
              onClick={() => setForm((f) => ({ ...f, projectType: t }))}
              className={cn(
                "rounded-full border px-3.5 py-2 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-violet/60",
                form.projectType === t
                  ? "border-accent-violet/70 bg-accent-violet/15 text-ink"
                  : "border-surface-border bg-white/[0.02] text-ink-muted hover:border-accent-violet/40 hover:text-ink",
              )}
            >
              {t}
            </button>
          ))}
        </div>,
      )}

      {field(
        "message",
        "Project details",
        <textarea
          id="cf-message"
          rows={4}
          value={form.message}
          onChange={set("message")}
          aria-invalid={!!errors.message}
          className={cn(inputClasses, "resize-y", errors.message && "border-red-400/60")}
          placeholder="What are you building, and what should it achieve?"
        />,
        true,
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-base-900 shadow-glow transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-violet focus-visible:ring-offset-2 focus-visible:ring-offset-base"
        >
          <Send className="h-4 w-4" /> Start a Project
        </button>
        <p className="text-xs text-ink-faint">
          Opens your email app with everything pre-filled — nothing is stored here.
        </p>
      </div>

      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-3 rounded-xl border border-accent-cyan/30 bg-accent-cyan/[0.06] p-4 text-sm text-ink-muted"
          >
            <p>
              Your email app should have opened with the enquiry pre-filled. If it
              didn&apos;t, copy it below and send it to{" "}
              <span className="font-mono text-ink">{SITE.email}</span>.
            </p>
            <button
              type="button"
              onClick={copyEnquiry}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-surface-border bg-white/[0.03] px-4 py-2 text-xs text-ink transition-colors hover:border-accent-violet/60"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent-cyan" /> Copied ✓
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy enquiry
                </>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
