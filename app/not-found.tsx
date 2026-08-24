import Link from "next/link";
import { Fragment } from "react";
import { AnimatedLines } from "@/components/system/AnimatedText";

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-ink px-6 text-center">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-40" />
      <div className="relative">
        <p className="label-sm text-fog">§ 404 — Record not found</p>
        <h1 className="display mt-8 text-[clamp(4rem,14vw,11rem)] leading-none text-ivory">
          <AnimatedLines
            lines={[
              <Fragment key="line-1">
                4<span className="italic text-gold">0</span>4
              </Fragment>,
            ]}
          />
        </h1>
        <p className="mx-auto mt-6 max-w-md text-[14.5px] leading-relaxed text-fog">
          The page you are looking for could not be located in the record. It may have been moved, archived or never
          filed.
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-solid">
            Return Home
          </Link>
          <Link href="/contact" className="btn-ghost">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
