"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const phases = [
  { label: "Breathe in", duration: 4000 },
  { label: "Hold", duration: 4000 },
  { label: "Breathe out", duration: 6000 },
];

export default function BreathingWidget() {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!isActive) return;
    const timer = setTimeout(() => {
      setPhaseIndex((prev) => (prev + 1) % phases.length);
    }, phases[phaseIndex].duration);
    return () => clearTimeout(timer);
  }, [phaseIndex, isActive]);

  const phase = phases[phaseIndex];

  const scaleValues =
    phaseIndex === 0
      ? [1, 1.15]
      : phaseIndex === 1
      ? [1.15, 1.15]
      : [1.15, 1];

  return (
    <section className="py-20 px-6 bg-[#F5F3EE]">
      <div className="max-w-md mx-auto text-center">
        <p className="text-[#6B7F71] text-xs tracking-[0.2em] uppercase mb-8">
          Take a moment
        </p>

        <button
          onClick={() => {
            setIsActive(!isActive);
            setPhaseIndex(0);
          }}
          className="relative w-40 h-40 mx-auto mb-8 cursor-pointer group"
          aria-label={isActive ? "Pause breathing exercise" : "Start breathing exercise"}
        >
          {/* Outer ring */}
          <motion.div
            animate={
              isActive
                ? { scale: scaleValues, opacity: [0.3, 0.5] }
                : { scale: 1, opacity: 0.2 }
            }
            transition={{ duration: phase.duration / 1000, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full border border-[#6B7F71]/30"
          />

          {/* Main circle */}
          <motion.div
            animate={
              isActive
                ? { scale: scaleValues }
                : { scale: [1, 1.03, 1] }
            }
            transition={
              isActive
                ? { duration: phase.duration / 1000, ease: "easeInOut" }
                : { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }
            className="absolute inset-3 rounded-full bg-gradient-to-br from-[#2F3E36] to-[#6B7F71] flex items-center justify-center"
          >
            <span className="text-[#EAE4D9] text-xs tracking-wider">
              {isActive ? phase.label : "Begin"}
            </span>
          </motion.div>
        </button>

        {isActive && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#6B7F71]/60 text-sm font-light"
          >
            {phase.label}...
          </motion.p>
        )}

        {!isActive && (
          <p className="text-[#6B7F71]/50 text-xs">
            Click to start a breathing exercise
          </p>
        )}
      </div>
    </section>
  );
}
