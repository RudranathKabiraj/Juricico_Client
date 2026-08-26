"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/content/site";
import { practices } from "@/content/practices";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Diamond } from "@/components/system/icons";

const EASE = [0.16, 1, 0.3, 1] as const;

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      document.documentElement.style.overflow = "hidden";
      const first = panelRef.current?.querySelector<HTMLElement>("a, button");
      first?.focus();
    } else {
      document.documentElement.style.overflow = "";
      if (toggleRef.current) toggleRef.current.focus();
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])"
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[95] flex flex-col bg-ink lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="shell flex h-[76px] items-center justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center border border-line rounded-full text-ivory hover:border-gold hover:text-gold transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto">
            <ul className="shell pb-10">
              {navLinks.map((link, i) =>
                link.mega ? (
                  <MobileMegaItem key={link.href} label={link.label} href={link.href} index={i} onNavigate={onClose} />
                ) : (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.6, ease: EASE }}
                    className="border-b border-line"
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="group flex items-baseline gap-5 py-5"
                    >
                      <span className="label-sm tabular-nums text-gold">0{i + 1}</span>
                      <span className="display text-[clamp(2rem,8vw,3rem)] text-ivory group-active:text-gold">
                        {link.label}
                      </span>
                    </Link>
                  </motion.li>
                )
              )}
            </ul>
          </nav>

          <motion.div
            className="shell border-t border-line py-7"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            <Link href="/appointment" onClick={onClose} className="btn-gold w-full">
              <span className="shiny-text">Request Consultation</span>
              <ArrowUpRight className="h-4 w-4 btn-arrow" />
            </Link>
            <div className="mt-6 flex flex-col gap-2 text-sm text-fog">
              <a href={`tel:${site.phoneHref}`} className="hover:text-gold transition-colors">
                {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className="hover:text-gold transition-colors">
                {site.email}
              </a>
              <p className="mt-2 flex items-center gap-2">
                <Diamond /> Mon–Sat · 9:00 AM – 6:00 PM
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MobileMegaItem({
  label,
  href,
  index,
  onNavigate,
}: {
  label: string;
  href: string;
  index: number;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ delay: 0.08 + index * 0.06, duration: 0.6, ease: EASE }}
      className="border-b border-line"
    >
      <div className="flex items-center justify-between">
        <Link href={href} onClick={onNavigate} className="flex flex-1 items-baseline gap-5 py-5">
          <span className="label-sm tabular-nums text-gold">0{index + 1}</span>
          <span className="display text-[clamp(2rem,8vw,3rem)] text-ivory">{label}</span>
        </Link>
        <button
          type="button"
          aria-expanded={expanded}
          aria-label={`${expanded ? "Collapse" : "Expand"} practice areas`}
          onClick={() => setExpanded((v) => !v)}
          className="flex h-11 w-11 shrink-0 items-center justify-center text-fog hover:text-gold transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            className={cn("h-5 w-5 transition-transform duration-300", expanded && "rotate-45")}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden"
          >
            {practices.map((p) => (
              <li key={p.slug}>
                <Link
                  href={p.slug}
                  onClick={onNavigate}
                  className="flex items-baseline gap-4 py-3 pl-10 text-fog hover:text-gold transition-colors"
                >
                  <span className="label-sm tabular-nums text-gold/70">{p.index}</span>
                  <span className="font-display text-xl">{p.title}</span>
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.li>
  );
}
