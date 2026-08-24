"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function Field({
  label,
  name,
  type = "text",
  error,
  required = false,
  autoComplete,
  className,
  min,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  required?: boolean;
  autoComplete?: string;
  className?: string;
  min?: string;
}) {
  const inputId = `${name}-input`;
  return (
    <div className={cn("relative", className)}>
      <label htmlFor={inputId} className="field-label">
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </label>
      <input
        id={inputId}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        min={min}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={cn("field", error && "border-[#d98f6a]")}
      />
      {error ? (
        <p id={`${inputId}-error`} role="alert" className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextAreaField({
  label,
  name,
  error,
  required = false,
  rows = 4,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  rows?: number;
}) {
  const inputId = `${name}-input`;
  return (
    <div>
      <label htmlFor={inputId} className="field-label">
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </label>
      <textarea
        id={inputId}
        name={name}
        rows={rows}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={cn("field resize-none", error && "border-[#d98f6a]")}
      />
      {error ? (
        <p id={`${inputId}-error`} role="alert" className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField({
  label,
  name,
  options,
  error,
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  error?: string;
  required?: boolean;
  placeholder?: string;
}) {
  const inputId = `${name}-input`;
  return (
    <div className="relative">
      <label htmlFor={inputId} className="field-label">
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </label>
      <select
        id={inputId}
        name={name}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={cn("field appearance-none bg-transparent", error && "border-[#d98f6a]")}
        defaultValue=""
      >
        {placeholder ? <option value="" disabled>{placeholder}</option> : null}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <span aria-hidden className="pointer-events-none absolute right-1 bottom-5 text-fog">▾</span>
    </div>
  );
}

export function Honeypot() {
  return (
    <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
      <label>
        Company website
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <button type="submit" disabled={pending} className="btn-gold min-w-56 disabled:opacity-60">
      {pending ? (
        <>
          <span
            aria-hidden
            className="h-3.5 w-3.5 animate-spin rounded-full border border-ink/30 border-t-ink"
          />
          Sending
        </>
      ) : (
        children
      )}
    </button>
  );
}

export function FormStatus({
  state,
  onReset,
  resetLabel = "Send another request",
}: {
  state: { status: "idle" | "success" | "error"; message: string };
  onReset?: () => void;
  resetLabel?: string;
}) {
  const reduce = useReducedMotion();

  if (state.status === "success") {
    return (
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        role="status"
        className="border border-gold/50 bg-soot/60 px-8 py-14 text-center"
      >
        <span aria-hidden className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path d="M4 12.5 10 18 20 6" strokeLinecap="square" />
          </svg>
        </span>
        <p className="display mt-7 text-[clamp(1.6rem,3vw,2.2rem)] text-ivory">{state.message}</p>
        {onReset ? (
          <button type="button" onClick={onReset} className="label-sm link-line mt-8 text-fog hover:text-gold transition-colors">
            {resetLabel}
          </button>
        ) : null}
      </motion.div>
    );
  }

  return (
    <AnimatePresence>
      {state.status === "error" ? (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          role="alert"
          className="overflow-hidden border-l-2 border-[#d98f6a] pl-4 text-[13px] text-[#d98f6a]"
        >
          {state.message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}
