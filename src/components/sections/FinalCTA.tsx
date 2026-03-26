"use client";

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="py-32 md:py-48 px-6 bg-[#0a1612] bg-noise relative overflow-hidden">
      {/* Deep ambient glow layers */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1a2e27_0%,transparent_60%)] opacity-80" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full bg-[#6B7F71]/15 blur-[150px]"
        style={{ animation: "breathe 15s ease-in-out infinite" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] max-w-[400px] max-h-[400px] rounded-full bg-[#EAE4D9]/10 blur-[120px]"
        style={{ animation: "pulse-soft 10s ease-in-out infinite 2s" }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="w-full flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-full border border-white/10 bg-white/5 flex items-center justify-center mb-10 backdrop-blur-sm">
            <span className="text-[#8fa89a] text-2xl">🌿</span>
          </div>

          <p className="text-[#6B7F71] text-[10px] tracking-[0.4em] uppercase mb-8 font-semibold">
            You&apos;ve read this far
          </p>
          
          {/* Glowing Header */}
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-[#EAE4D9]/20 blur-[80px] rounded-full" />
            <h2 className="relative font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-[4.5rem] text-[#EAE4D9] mb-8 leading-[1.15]">
              Maybe this is your sign<br />
              <span className="italic text-[#8fa89a] font-normal">to begin.</span>
            </h2>
          </div>

          <p className="text-[#8fa89a] text-lg md:text-xl font-light mb-16 tracking-wide">
            You deserve a space where you can simply be.
          </p>

          <a
            href="#intake"
            className="group relative inline-flex items-center gap-4 px-10 py-5 rounded-full bg-[#EAE4D9] text-[#0a1612] text-[13px] tracking-[0.2em] font-semibold uppercase transition-all duration-700 hover:bg-white hover:shadow-[0_0_60px_rgba(234,228,217,0.3)] hover:-translate-y-1"
          >
            <span>Book Your Session</span>
            <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#0a1612]/10 transition-transform duration-500 group-hover:bg-[#0a1612]/20">
              <svg
                className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
