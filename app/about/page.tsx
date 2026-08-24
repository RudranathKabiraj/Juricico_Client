import type { Metadata } from "next";
import { Fragment } from "react";
import { AnimatedLines, ScrollIllumination } from "@/components/system/AnimatedText";
import { EyebrowRow, SectionHeading } from "@/components/system/SectionHeading";
import { FadeIn } from "@/components/system/Reveal";
import { Locations } from "@/components/home/Locations";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Diamond } from "@/components/system/icons";

export const metadata: Metadata = {
  title: "About the Firm",
  description:
    "Juridico is a multifaceted law firm providing services in corporate, commercial and legal matters — with lawyers who have held key in-house positions across corporates and transnational organisations.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-ink">
        <div
          aria-hidden
          className="grid-bg absolute inset-0 opacity-50"
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
        <div className="shell relative pb-20 pt-36 md:pb-28 md:pt-44">
          <EyebrowRow left="About" right="Your Legal Partner" />
          <h1 className="display mt-12 max-w-[15ch] text-balance text-[clamp(2.8rem,7.5vw,6.5rem)] text-ivory">
            <AnimatedLines
              lines={[
                <Fragment key="line-1">We look at the law</Fragment>,
                <Fragment key="line-2">
                  <em className="italic text-gold">differently.</em>
                </Fragment>,
              ]}
            />
          </h1>
        </div>
      </section>

      <section className="bg-ivory text-ink">
        <div className="shell py-24 md:py-32">
          <SectionHeading index="01" eyebrow="The Firm" dark={false} title="A multifaceted law firm." />
          <div className="mt-14 grid gap-12 lg:grid-cols-3">
            {[
              "Juridico is a multifaceted law firm providing services in corporate, commercial and legal matters and is dedicated to provide the highest quality services to its clients. Juridico believes in closely understanding the problems of its clients and solving them with a unique combination of legal and practical skills of its teams. Our vision is to be a one-stop solution to every legal, corporate and management problem that its clients may encounter in achieving their business goals and objectives.",
              "Juridico understands the issues faced by corporate decision makers because many of our lawyers have held key in-house positions across various corporates and trans-national organisations. We understand how economic, social and political issues affect operations because our lawyers have navigated the complex business and regulatory environment themselves. Outstanding client service is a cornerstone of our practice — one that has withstood the test of geography, economy and time. We are proud of the recognition we have received from our clients for our commitment to service, and we value their satisfaction as the best measure of our success.",
              "Juridico has a dedicated team of professionals from various fields who have attained the highest quality of expertise in delivering the best solutions and hassle-free services to its clientele. We always try to use innovation-at-work approaches in our services to provide one-stop solutions to our clients.",
            ].map((para, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <p className="border-t border-line-dark pt-6 text-[14.5px] leading-relaxed text-ink/75 first:border-t-2 first:border-bronze first:pt-7 first:text-[16px] first:text-ink/90 lg:first:-mt-2">
                  {para}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-coal">
        <div className="shell py-24 md:py-32">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <p className="label-sm flex items-center gap-3 text-gold">
              <Diamond /> Our Vision
            </p>
            <ScrollIllumination
              className="mt-10 font-display text-[clamp(1.6rem,3.6vw,2.9rem)] leading-snug"
              text="To be the one-stop solution to every legal, corporate and management problem our clients may encounter in achieving their business goals and objectives."
            />
          </div>
        </div>
      </section>

      <Locations />
      <CtaBanner />
    </>
  );
}
