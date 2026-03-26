"use client";

import { motion } from "framer-motion";

/* ---------- Minimal vine/tendril accent for edges ---------- */
const VineTendril = ({ className, flip }: { className?: string; flip?: boolean }) => (
  <svg
    viewBox="0 0 120 600"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={flip ? { transform: "scaleX(-1)" } : undefined}
  >
    <defs>
      <linearGradient id="vineGrad" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
        <stop offset="30%" stopColor="currentColor" stopOpacity="0.4" />
        <stop offset="70%" stopColor="currentColor" stopOpacity="0.4" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g stroke="url(#vineGrad)" strokeWidth="1.2" strokeLinecap="round" fill="none">
      {/* Main flowing vine */}
      <path d="M 60 0 C 55 60, 40 100, 50 150 C 60 200, 70 220, 55 280 C 40 340, 50 380, 60 420 C 70 460, 55 520, 60 600" />

      {/* Small curling tendrils branching out */}
      <path d="M 50 120 C 35 110, 25 100, 20 85 C 15 70, 25 65, 32 78" />
      <path d="M 55 180 C 70 170, 80 155, 88 145 C 96 135, 85 130, 78 142" />
      <path d="M 48 260 C 30 250, 18 240, 12 225 C 6 210, 18 208, 25 220" />
      <path d="M 58 340 C 75 330, 88 318, 95 305 C 102 292, 90 288, 82 300" />
      <path d="M 52 420 C 35 412, 22 400, 15 385 C 8 370, 20 368, 28 382" />
      <path d="M 62 500 C 78 490, 90 478, 96 465 C 102 452, 90 450, 84 462" />

      {/* Tiny leaf-like curls */}
      <path d="M 20 85 C 12 78, 8 68, 14 64 C 20 60, 22 72, 20 85" fill="currentColor" fillOpacity="0.15" />
      <path d="M 88 145 C 98 138, 105 128, 100 122 C 95 116, 90 130, 88 145" fill="currentColor" fillOpacity="0.15" />
      <path d="M 12 225 C 4 218, 0 206, 6 202 C 12 198, 14 212, 12 225" fill="currentColor" fillOpacity="0.15" />
      <path d="M 95 305 C 105 298, 112 286, 107 280 C 102 274, 97 290, 95 305" fill="currentColor" fillOpacity="0.15" />
      <path d="M 15 385 C 6 378, 2 366, 8 362 C 14 358, 16 372, 15 385" fill="currentColor" fillOpacity="0.15" />

      {/* Tiny dots for sparkle */}
      <circle cx="20" cy="85" r="1.5" fill="currentColor" fillOpacity="0.25" />
      <circle cx="88" cy="145" r="1.5" fill="currentColor" fillOpacity="0.25" />
      <circle cx="12" cy="225" r="1.5" fill="currentColor" fillOpacity="0.25" />
      <circle cx="95" cy="305" r="1.5" fill="currentColor" fillOpacity="0.25" />
      <circle cx="15" cy="385" r="1.5" fill="currentColor" fillOpacity="0.25" />
      <circle cx="96" cy="465" r="1.5" fill="currentColor" fillOpacity="0.25" />
    </g>
  </svg>
);

/* ---------- Small corner ornament ---------- */
const CornerOrnament = ({ className, rotate }: { className?: string; rotate?: number }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
  >
    <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.6">
      {/* Corner branch growing inward */}
      <path d="M 0 0 C 30 20, 50 50, 60 90" />
      <path d="M 0 0 C 20 30, 50 50, 90 60" />
      {/* Small curls at the tips */}
      <path d="M 60 90 C 65 100, 70 108, 65 115 C 60 122, 55 112, 58 102" />
      <path d="M 90 60 C 100 65, 108 70, 115 65 C 122 60, 112 55, 102 58" />
      {/* Tiny inner tendrils */}
      <path d="M 25 25 C 32 30, 38 40, 35 50 C 32 58, 28 48, 30 40" />
      {/* Dots */}
      <circle cx="60" cy="90" r="2.5" fill="currentColor" fillOpacity="0.3" />
      <circle cx="90" cy="60" r="2.5" fill="currentColor" fillOpacity="0.3" />
      <circle cx="35" cy="50" r="2" fill="currentColor" fillOpacity="0.25" />
    </g>
  </svg>
);

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] pt-[140px] pb-24 flex flex-col justify-center items-center overflow-hidden bg-[#0a1612] bg-noise"
    >
      {/* Background radial gradients for emotional depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#2F3E36_0%,transparent_70%)] opacity-80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,#1a2e27_0%,transparent_50%)] opacity-60" />

      {/* ===== EDGE DECORATIONS ONLY — center stays clean ===== */}

      {/* Left vine tendril */}
      <motion.div
        className="absolute left-0 top-0 h-full text-[#EAE4D9]/60 pointer-events-none"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
      >
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        >
          <VineTendril className="w-[100px] md:w-[140px] h-full opacity-60" />
        </motion.div>
      </motion.div>

      {/* Right vine tendril (mirrored) */}
      <motion.div
        className="absolute right-0 top-0 h-full text-[#8fa89a]/50 pointer-events-none"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 2, delay: 0.8, ease: "easeOut" }}
      >
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        >
          <VineTendril className="w-[100px] md:w-[140px] h-full opacity-50" flip />
        </motion.div>
      </motion.div>

      {/* Top-left corner ornament */}
      <motion.div
        className="absolute top-6 left-6 text-[#EAE4D9]/40 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.5, delay: 1 }}
      >
        <CornerOrnament className="w-[140px] h-[140px] md:w-[200px] md:h-[200px]" />
      </motion.div>

      {/* Top-right corner ornament */}
      <motion.div
        className="absolute top-6 right-6 text-[#EAE4D9]/40 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.5, delay: 1.3 }}
      >
        <CornerOrnament className="w-[140px] h-[140px] md:w-[200px] md:h-[200px]" rotate={90} />
      </motion.div>

      {/* Bottom-left corner ornament */}
      <motion.div
        className="absolute bottom-6 left-6 text-[#8fa89a]/35 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.5, delay: 1.5 }}
      >
        <CornerOrnament className="w-[120px] h-[120px] md:w-[180px] md:h-[180px]" rotate={270} />
      </motion.div>

      {/* Bottom-right corner ornament */}
      <motion.div
        className="absolute bottom-6 right-6 text-[#8fa89a]/35 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.5, delay: 1.7 }}
      >
        <CornerOrnament className="w-[120px] h-[120px] md:w-[180px] md:h-[180px]" rotate={180} />
      </motion.div>

      {/* Subtle ambient glow orbs — pushed to edges */}
      <div
        className="absolute top-[5%] left-[0%] w-[35vw] h-[35vw] max-w-[500px] max-h-[500px] rounded-full bg-[#6B7F71]/15 blur-[120px]"
        style={{ animation: "breathe 12s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-[5%] right-[0%] w-[30vw] h-[30vw] max-w-[450px] max-h-[450px] rounded-full bg-[#EAE4D9]/10 blur-[100px]"
        style={{ animation: "breathe 15s ease-in-out infinite 3s" }}
      />

      {/* Content wrapper — centered with clean space */}
      <div className="relative z-10 w-full text-center px-6 max-w-4xl mx-auto flex flex-col items-center">

        {/* Glowing text effect */}
        <div className="relative mb-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 1 }}
            className="absolute inset-0 bg-[#EAE4D9]/10 blur-[80px] rounded-full"
          />
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative flex flex-col gap-2 leading-[1.1] tracking-tight"
          >
            <span className="text-[#F5F3EE] font-medium" style={{ fontSize: "clamp(3rem, 6vw, 4.5rem)" }}>
              Some days feel heavier
            </span>
            <span className="italic text-[#8fa89a] font-light" style={{ fontSize: "clamp(2.4rem, 4.5vw, 3.8rem)" }}>
              than others.
            </span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-[#F5F3EE]/85 text-lg md:text-xl font-light mb-10 max-w-lg mx-auto leading-loose"
        >
          You don&apos;t have to carry it alone. Welcome to a safe space for your mind.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 1.2, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <a
            href="#feelings"
            className="group relative inline-flex items-center gap-4 px-8 py-4 rounded-full bg-white/[0.08] backdrop-blur-[10px] border border-white/[0.15] text-[#F5F3EE] text-sm tracking-[0.15em] uppercase transition-all duration-500 shadow-sm hover:-translate-y-[2px] hover:shadow-lg hover:shadow-white/10 hover:bg-white/[0.12]"
          >
            <span>Start Your Journey</span>
            <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/10 transition-transform duration-500 group-hover:bg-white/20">
              <svg
                className="w-4 h-4 transition-transform duration-500 group-hover:translate-y-[1px]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
                />
              </svg>
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
