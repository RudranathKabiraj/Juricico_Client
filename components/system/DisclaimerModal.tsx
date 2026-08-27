"use client";

import { useEffect, useState } from "react";

export function DisclaimerModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Only access localStorage on client-side mount
    const accepted = localStorage.getItem("juridico_disclaimer_accepted");
    if (!accepted) {
      setIsOpen(true);
      // Wait a brief moment to ensure Lenis has loaded, then lock scrolling
      setTimeout(() => {
        (window as any).lenis?.stop();
      }, 100);
    }
  }, []);

  const handleAgree = () => {
    setIsOpen(false);
    localStorage.setItem("juridico_disclaimer_accepted", "true");
    (window as any).lenis?.start();
  };

  const handleDisagree = () => {
    // Redirect BCI-disagreeing users to Google
    window.location.href = "https://www.google.com";
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#0b0b0a]/85 p-4 backdrop-blur-md"
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden border border-line-strong bg-[#131210] shadow-2xl md:max-h-[85vh]">
        
        {/* Compliance Header */}
        <div className="bg-[#b91c1c] py-4 text-center">
          <h2 id="disclaimer-title" className="font-display text-lg font-semibold tracking-wider text-white uppercase">
            Disclaimer
          </h2>
        </div>

        {/* Legal Scroll Area */}
        <div
          data-lenis-prevent
          className="overflow-y-auto p-6 md:p-8 pr-4 flex-1 text-[13.5px] leading-relaxed text-bone/75 space-y-5 custom-scrollbar"
        >
          <p className="font-medium text-ivory">
            As per the rules of the Bar Council of India, we are not permitted to solicit work and advertise. By clicking on the button &ldquo;I Agree&rdquo; below, the user acknowledges the following:
          </p>

          <p>
            This Web site (www.juridico.co.in) is a resource for informational purposes only and is intended, but not promised or guaranteed, to be correct, complete, and up-to-date. Juridico Consultancy & Partners does not warrant that the information contained on this Web site is accurate or complete, and hereby disclaims any and all liability to any person for any loss or damage caused by errors or omissions, whether such errors or omissions result from negligence, accident or any other cause.
          </p>

          <p>
            Juridico Consultancy & Partners further assumes no liability for the interpretation and/or use of the information contained on this website, nor does it offer a warranty of any kind, either expressed or implied. The owner of this Web site does not intend links from this site to other Internet Websites to be referrals to, endorsements of, or affiliations with the linked entities. Juridico Consultancy & Partners is not responsible for, and makes no representations or warranties about, the contents of Web sites to which links may be provided from this Web site.
          </p>

          <p>
            This Web site is not intended to be a source of advertising or solicitation and the contents of the web site should not be construed as legal advice. The reader should not consider this information to be an invitation for a lawyer-client relationship and should not rely on information provided herein and should always seek the advice of competent counsel licensed to practice in the reader&apos;s country/state. Transmission, receipt or use of this Web site does not constitute or create a lawyer-client relationship. No recipients of content from this Website should act, or refrain from acting, based upon any or all of the contents of this site.
          </p>

          <p>
            Furthermore, the owner of this Web site does not wish to represent anyone desiring representation based solely upon viewing this Web site or in a country/state where this Website fails to comply with all laws and ethical rules of that state. Finally, the reader is warned that the use of Internet e-mail for confidential or sensitive information is susceptible to risks of lack of confidentiality associated with sending email over the Internet.
          </p>
        </div>

        {/* Buttons Panel */}
        <div className="flex flex-wrap items-center justify-center gap-4 border-t border-line p-5 bg-[#0b0b0a]/30">
          <button
            onClick={handleAgree}
            className="flex h-11 min-w-[140px] items-center justify-center bg-gold px-6 py-2 label-sm font-semibold uppercase tracking-wider text-ink transition-colors duration-300 hover:bg-gold/90"
          >
            I Agree
          </button>
          <button
            onClick={handleDisagree}
            className="flex h-11 min-w-[140px] items-center justify-center border border-gold/40 px-6 py-2 label-sm font-semibold uppercase tracking-wider text-gold transition-colors duration-300 hover:bg-gold/5"
          >
            I Disagree
          </button>
        </div>

      </div>
    </div>
  );
}
