"use client";

import { Diamond } from "@/components/system/icons";
import { ScrollIllumination } from "@/components/system/AnimatedText";
import { AmbientParticles } from "@/components/system/AmbientParticles";
import { LightRays } from "@/components/system/LightRays";

export function VisionSection() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 75% 30%, rgba(180,154,106,0.09), transparent 65%), radial-gradient(ellipse 45% 55% at 15% 70%, rgba(140,115,80,0.07), transparent 60%)",
        }}
      />
      <div className="absolute inset-0 pointer-events-none opacity-[0.65] z-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#b49a6a"
          raysSpeed={0.8}
          lightSpread={0.65}
          rayLength={1.8}
          pulsating={true}
          followMouse={true}
          mouseInfluence={0.05}
          noiseAmount={0.02}
          distortion={0.03}
        />
      </div>
      <AmbientParticles count={14} color="gold" opacity={0.2} sizeRange={[1.5, 3.5]} speedRange={[15, 28]} />
      <div className="shell relative">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <p className="label-sm flex items-center gap-3 text-gold">
            <Diamond /> Our Vision
          </p>
          <ScrollIllumination
            className="mt-10 font-display text-[clamp(1.6rem,3.6vw,2.9rem)] leading-snug"
            text={'To be a "one-stop solution to every legal, corporate and management problem" that our clients may encounter in establishing, operating, protecting and growing their businesses.'}
          />
        </div>

        <div className="mx-auto mt-24 max-w-4xl border-t border-line/30 pt-16 text-center">
          <p className="label-sm flex items-center justify-center gap-3 text-gold">
            <Diamond /> Our Commitment
          </p>
          <h3 className="display mt-10 text-[clamp(1.5rem,3.2vw,2.5rem)] text-ivory">
            We strive to be a one-stop legal, corporate and management advisory partner for our clients.
          </h3>
          <p className="mx-auto mt-8 max-w-3xl text-[15px] leading-relaxed text-bone/75">
            Whether you are establishing a business, entering into a transaction, managing regulatory requirements, protecting intellectual property, recovering outstanding dues or resolving a complex dispute, <strong className="text-ivory">Juridico Consultancy & Partners</strong> is committed to providing strategic legal solutions tailored to your requirements.
          </p>
        </div>
      </div>
    </section>
  );
}