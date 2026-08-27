"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FadeIn } from "@/components/system/Reveal";
import { AmbientParticles } from "@/components/system/AmbientParticles";

type TabContent = {
  id: string;
  title: string;
  category: string;
  text: string;
};

const tabs: TabContent[] = [
  {
    id: "01",
    title: "Approach & Context",
    category: "Philosophy",
    text: "At Juridico, we believe that effective legal advice begins with a thorough understanding of our client's business, objectives, challenges and the practical circumstances surrounding each matter. We work closely with our clients to understand their requirements, identify potential legal and commercial risks, and develop solutions that are legally sound, commercially viable and aligned with their business objectives.",
  },
  {
    id: "02",
    title: "Core Capability",
    category: "Services",
    text: "Juridico provides high-quality legal services across a broad spectrum of practice areas. Our core team of experienced and dedicated professionals is committed to delivering efficient, responsive and solution-oriented legal services. The firm has particular expertise in Corporate & Commercial Law, Indirect Taxation, Real Estate Due Diligence, Intellectual Property Law, Technology Law and General Litigation.",
  },
  {
    id: "03",
    title: "Methodology",
    category: "Practice",
    text: "Our approach combines legal knowledge, professional experience, business understanding and practical problem-solving skills. We strive not merely to advise our clients on what the law provides, but to help them understand how legal principles can be effectively applied to address challenges, manage risks and achieve their business goals and objectives.",
  },
  {
    id: "04",
    title: "Firm Vision",
    category: "Future",
    text: "Our vision is to be a \"one-stop solution to every legal, corporate and management problem\" that our clients may encounter in establishing, operating, protecting and growing their businesses. We aim to build long-term professional relationships with our clients by becoming a trusted legal and strategic partner, providing timely, practical and commercially focused advice rather than merely acting as a conventional legal service provider.",
  },
];

export function TheFirmInteractive() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="relative overflow-hidden bg-ivory text-ink border-b border-line-dark/10">
      {/* Dynamic Moving Auroral Gradient blobs (Option 2/3 upgrade) */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes glow-float-1 {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); opacity: 0.65; }
          33% { transform: translate(120px, -80px) scale(1.2) rotate(120deg); opacity: 0.9; }
          66% { transform: translate(-80px, 60px) scale(0.85) rotate(240deg); opacity: 0.55; }
          100% { transform: translate(0px, 0px) scale(1) rotate(360deg); opacity: 0.65; }
        }
        @keyframes glow-float-2 {
          0% { transform: translate(0px, 0px) scale(1.1) rotate(0deg); opacity: 0.75; }
          50% { transform: translate(-100px, 80px) scale(0.85) rotate(-180deg); opacity: 0.5; }
          100% { transform: translate(0px, 0px) scale(1.1) rotate(-360deg); opacity: 0.75; }
        }
        .animate-glow-1 { animation: glow-float-1 16s infinite ease-in-out; }
        .animate-glow-2 { animation: glow-float-2 20s infinite ease-in-out; }
      `}} />

      {/* Background radial spotlight and dynamic ambient particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Blob 1: Top Right Rich Gold Sand (Darkened) */}
        <div 
          className="absolute -top-[15%] -right-[5%] w-[550px] h-[550px] rounded-full bg-[rgba(196,168,131,0.48)] blur-[120px] animate-glow-1 pointer-events-none" 
        />
        {/* Blob 2: Bottom Left Soft Bronze Champagne (Darkened) */}
        <div 
          className="absolute -bottom-[15%] -left-[5%] w-[650px] h-[650px] rounded-full bg-[rgba(173,148,114,0.36)] blur-[130px] animate-glow-2 pointer-events-none" 
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 85% 45%, rgba(140,115,80,0.06), transparent 70%)",
          }}
        />
      </div>
      <AmbientParticles count={8} color="bronze" opacity={0.06} sizeRange={[1.5, 3]} speedRange={[8, 16]} />

      <div className="shell relative z-10 py-24 md:py-36">
        <div className="grid gap-16 lg:grid-cols-[400px_1fr] lg:gap-24">
          
          {/* Left Sticky Sidebar: Header Only (Light Theme) */}
          <div className="lg:sticky lg:top-36 lg:self-start space-y-6">
            <div className="flex items-center gap-3 text-bronze">
              <span className="text-[11px] font-mono tracking-widest uppercase">01 / Overview</span>
              <span className="h-px w-8 bg-bronze/40" />
            </div>
            <h2 className="display text-balance text-[clamp(2.5rem,5vw,4.2rem)] text-ink leading-none">
              The <span className="italic text-bronze">Firm.</span>
            </h2>
            <p className="text-[12px] leading-relaxed text-smoke max-w-xs uppercase tracking-wider font-mono">
              Incorporated in 2020 · Strategic Counsel
            </p>
          </div>

          {/* Right Panel: Narrative & Tabs (Light Theme) */}
          <div className="space-y-14">
            
            {/* Lead Narrative Block */}
            <FadeIn>
              <div className="border-l-2 border-bronze pl-8 py-2">
                <p className="text-[19px] md:text-[22px] font-display font-medium leading-relaxed text-ink/90">
                  Juridico Consultancy & Partners is a multifaceted law firm incorporated in 2020 providing comprehensive legal, corporate, commercial and management advisory services to individuals, entrepreneurs, startups, businesses and corporate organisations. We are committed to delivering high-quality, practical and result-oriented legal solutions tailored to the diverse and evolving needs of our clients.
                </p>
              </div>
            </FadeIn>

            {/* Sliding interactive tabs system */}
            <div className="space-y-8 pt-10 border-t border-line-dark/10">
              
              {/* Tab Toggles Bar with layout transitions */}
              <div className="flex flex-wrap gap-2 md:gap-3 border-b border-line-dark/10 pb-4">
                {tabs.map((tab, idx) => {
                  const isActive = activeTab === idx;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(idx)}
                      className={`relative px-4 py-2.5 rounded-md text-[13px] font-medium tracking-wide transition-colors duration-300 cursor-pointer ${
                        isActive ? "text-bronze" : "text-ink/50 hover:text-ink"
                      }`}
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        <span className="font-mono text-[10px] opacity-80">{tab.id}</span>
                        {tab.title.split(" ")[0]}
                      </span>
                      {isActive && (
                        <motion.div
                          layoutId="activeTabGlow"
                          className="absolute inset-0 rounded-md bg-bronze/10 border border-bronze/20 z-0"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Content Panel */}
              <div className="min-h-[160px] relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3 text-bronze">
                      <span className="text-[10px] font-mono tracking-widest uppercase">
                        {tabs[activeTab].category}
                      </span>
                      <span className="h-px w-4 bg-bronze/40" />
                      <h4 className="font-display text-[17px] font-medium text-ink">
                        {tabs[activeTab].title}
                      </h4>
                    </div>

                    <p className="text-[15.5px] leading-relaxed text-ink/75 font-sans max-w-3xl">
                      {tabs[activeTab].text}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
