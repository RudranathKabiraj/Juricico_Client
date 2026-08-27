import type { SVGProps } from "react";
import Image from "next/image";

export function JLogo({ className, dark = true }: { className?: string; dark?: boolean }) {
  return (
    <Image
      src="/logo-white.png"
      alt="J"
      width={49}
      height={18}
      className={`h-4.5 w-auto object-contain inline-block align-middle ${!dark ? "brightness-0 opacity-80" : "opacity-90"} ${className ?? ""}`}
    />
  );
}

export function Phone(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...props}>
      <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...props}>
      <path d="M7 17 17 7M9 7h8v8" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...props}>
      <path d="M4 12h16m-6-6 6 6-6 6" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowDownLeft(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...props}>
      <path d="M17 7 7 17M15 17H7V9" strokeLinecap="square" />
    </svg>
  );
}

export function Plus(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden {...props}>
      <path d="M12 5v14M5 12h14" strokeLinecap="square" />
    </svg>
  );
}

export function Diamond({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block h-1.5 w-1.5 rotate-45 bg-gold ${className ?? ""}`}
    />
  );
}
