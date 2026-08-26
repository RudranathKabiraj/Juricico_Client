"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

// Custom Check Icon for Validation
function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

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
  const [value, setValue] = useState("");
  const inputId = `${name}-input`;

  // Validation rules for showing a subtle success tick
  const isValid = () => {
    if (!value) return false;
    if (required && value.trim() === "") return false;
    if (type === "email") {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
    if (type === "tel") {
      return value.replace(/\D/g, "").length >= 10;
    }
    return value.length >= 2;
  };

  return (
    <div className={cn("relative group", className)}>
      <label
        htmlFor={inputId}
        className="field-label transition-colors duration-300 group-focus-within:text-gold"
      >
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </label>
      <div className="relative">
        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required={required}
          autoComplete={autoComplete}
          min={min}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn("field pr-8", error && "border-[#d98f6a]")}
        />
        {/* Glow focus line expansion */}
        <div className="absolute bottom-0 left-0 h-[1.5px] w-full bg-gold scale-x-0 origin-center transition-transform duration-500 ease-[var(--ease-precise)] group-focus-within:scale-x-100" />
        
        {/* Success checkmark validation */}
        <AnimatePresence>
          {isValid() && !error && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5, y: "-50%" }}
              animate={{ opacity: 0.8, scale: 1, y: "-50%" }}
              exit={{ opacity: 0, scale: 0.5, y: "-50%" }}
              className="absolute right-0 top-1/2 text-gold"
            >
              <CheckIcon className="h-4.5 w-4.5" />
            </motion.span>
          )}
        </AnimatePresence>
      </div>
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
  const [value, setValue] = useState("");
  const inputId = `${name}-input`;

  const isValid = () => {
    if (!value) return false;
    if (required && value.trim() === "") return false;
    return value.length >= 5;
  };

  return (
    <div className="relative group sm:col-span-2">
      <label
        htmlFor={inputId}
        className="field-label transition-colors duration-300 group-focus-within:text-gold"
      >
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </label>
      <div className="relative">
        <textarea
          id={inputId}
          name={name}
          rows={rows}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn("field pr-8 resize-none", error && "border-[#d98f6a]")}
          style={{ minHeight: `${rows * 20}px`, height: `${rows * 20}px`, overflow: "auto" }}
        />
        {/* Glow focus line expansion */}
        <div className="absolute bottom-0 left-0 h-[1.5px] w-full bg-gold scale-x-0 origin-center transition-transform duration-500 ease-[var(--ease-precise)] group-focus-within:scale-x-100" />
        
        {/* Success checkmark validation */}
        <AnimatePresence>
          {isValid() && !error && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 0.8, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute right-0 bottom-4 text-gold"
            >
              <CheckIcon className="h-4.5 w-4.5" />
            </motion.span>
          )}
        </AnimatePresence>
      </div>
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
  const [value, setValue] = useState("");
  const inputId = `${name}-input`;

  const isValid = () => {
    return value !== "";
  };

  return (
    <div className="relative group">
      <label
        htmlFor={inputId}
        className="field-label transition-colors duration-300 group-focus-within:text-gold"
      >
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </label>
      <div className="relative">
        <select
          id={inputId}
          name={name}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn("field appearance-none bg-transparent pr-8", error && "border-[#d98f6a]")}
        >
          {placeholder ? <option value="" disabled>{placeholder}</option> : null}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {/* Glow focus line expansion */}
        <div className="absolute bottom-0 left-0 h-[1.5px] w-full bg-gold scale-x-0 origin-center transition-transform duration-500 ease-[var(--ease-precise)] group-focus-within:scale-x-100" />
        
        <span aria-hidden className="pointer-events-none absolute right-1 bottom-4 text-fog group-focus-within:text-gold transition-colors duration-300">▾</span>
        
        {/* Success checkmark validation */}
        <AnimatePresence>
          {isValid() && !error && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5, y: "-50%" }}
              animate={{ opacity: 0.8, scale: 1, y: "-50%" }}
              exit={{ opacity: 0, scale: 0.5, y: "-50%" }}
              className="absolute right-6 top-1/2 text-gold"
            >
              <CheckIcon className="h-4.5 w-4.5" />
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      {error ? (
        <p id={`${inputId}-error`} role="alert" className="field-error">
          {error}
        </p>
      ) : null}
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
