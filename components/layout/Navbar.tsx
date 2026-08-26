"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/content/site";
import { practices } from "@/content/practices";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/system/icons";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleCloseMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "rise-down fixed inset-x-0 top-0 z-[100] transition-all duration-500",
          scrolled || megaOpen || mobileOpen
            ? "border-b border-line bg-ink/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div
          className="shell relative flex h-[76px] items-center justify-between"
          onMouseLeave={megaOpen ? scheduleCloseMega : undefined}
        >
          <Link
            href="/"
            aria-label="Juridico Consultancy & Partners — Home"
            className="group flex items-center"
          >
            <Image
              src="/logo-white.png"
              alt="Juridico Consultancy & Partners"
              width={168}
              height={61}
              priority
              className="h-auto w-[150px] transition-opacity duration-300 group-hover:opacity-80 md:w-[168px]"
            />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navLinks.map((link) =>
                link.mega ? (
                  <li key={link.href} className="relative">
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      onClick={() => setMegaOpen((v) => !v)}
                      onMouseEnter={openMega}
                      onFocus={openMega}
                      className={cn(
                        "label link-line py-2 transition-colors duration-300",
                        isActive(link.href) || megaOpen ? "text-gold" : "text-ivory/85 hover:text-ivory"
                      )}
                    >
                      {link.label}
                    </button>
                  </li>
                ) : (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onMouseEnter={() => setMegaOpen(false)}
                      className={cn(
                        "label link-line py-2 transition-colors duration-300",
                        isActive(link.href) ? "text-gold" : "text-ivory/85 hover:text-ivory"
                      )}
                      aria-current={isActive(link.href) ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-5">
            <Link href="/appointment" className="btn-ghost hidden px-4 py-2.5 text-[10.5px] md:inline-flex">
              <span className="shiny-text-light">Request Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5 btn-arrow" />
            </Link>

            <button
              type="button"
              className="flex h-11 w-11 flex-col items-center justify-center gap-[7px] lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span
                className={cn(
                  "block h-px w-7 bg-ivory transition-transform duration-300",
                  mobileOpen && "translate-y-[4px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-px w-7 bg-ivory transition-transform duration-300",
                  mobileOpen && "-translate-y-[4px] -rotate-45"
                )}
              />
            </button>
          </div>

          <AnimatePresence>
            {megaOpen && (
              <motion.div
                key="mega"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-x-0 top-full hidden lg:block"
                onMouseEnter={openMega}
                id="mega-menu"
              >
                <div className="border-b border-line bg-ink">
                  <div className="shell py-10">
                    <div>
                      <p className="label-sm mb-6 text-fog">Practice Areas</p>
                      <ul className="grid grid-cols-4 gap-x-8 gap-y-4">
                        {practices.map((p, i) => (
                          <motion.li
                            key={p.slug}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.02 * i + 0.02, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          >
                            <Link
                              href={p.slug}
                              onClick={() => setMegaOpen(false)}
                              className={cn(
                                "group/item flex items-baseline gap-2.5 border-b border-line/40 pb-2 transition-colors duration-300 hover:border-gold/60",
                                isActive(p.slug) && "border-gold/60"
                              )}
                            >
                              <span className="label-sm tabular-nums text-gold/75">{p.index}</span>
                              <span className={cn("font-display text-[15px] font-medium text-ivory/90 group-hover/item:text-gold transition-colors duration-300", isActive(p.slug) && "text-gold")}>
                                {p.title}
                              </span>
                            </Link>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
