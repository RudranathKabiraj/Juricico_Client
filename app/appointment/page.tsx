import type { Metadata } from "next";
import { Fragment } from "react";
import { AnimatedLines } from "@/components/system/AnimatedText";
import { EyebrowRow } from "@/components/system/SectionHeading";
import { FadeIn } from "@/components/system/Reveal";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { Diamond } from "@/components/system/icons";

export const metadata: Metadata = {
  title: "Request an Appointment",
  description:
    "Request your first consultation with Juridico Consultancy & Partners — free and without obligation. Choose a practice area, date and time, and our team will confirm.",
  alternates: { canonical: "/appointment" },
};

export default function AppointmentPage() {
  return (
    <section className="relative min-h-svh overflow-hidden bg-coal">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-40" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 85% 10%, rgb(180 154 106 / 0.08), transparent 60%)",
        }}
      />

      <div className="shell relative grid gap-16 pb-24 pt-36 md:pt-44 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <div>
          <EyebrowRow left="Appointment" right="First consultation free" />
          <h1 className="display mt-12 max-w-[13ch] text-balance text-[clamp(2.6rem,6vw,5rem)] text-ivory">
            <AnimatedLines
              lines={[
                <Fragment key="line-1">Let&apos;s find</Fragment>,
                <Fragment key="line-2">
                  the right <em className="italic text-gold">time.</em>
                </Fragment>,
              ]}
            />
          </h1>
          <FadeIn delay={0.2}>
            <p className="mt-8 max-w-md text-[15px] leading-relaxed text-bone/75">
              Your first consultation is free — no obligation needed. Tell us what you need and when you&apos;re
              available; our team will confirm your appointment.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <ul className="mt-14 space-y-5 border-t border-line pt-8">
              {[
                "Mon – Sat · 9:00 AM – 6:00 PM",
                "Sunday · Closed",
                "In person at our New Delhi offices, or by phone",
              ].map((line) => (
                <li key={line} className="label flex items-center gap-3 text-fog">
                  <Diamond /> {line}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <FadeIn delay={0.15}>
          <div className="border border-line bg-ink/60 p-7 md:p-12">
            <p className="label-sm mb-8 text-gold">Request an appointment</p>
            <AppointmentForm />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
