"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";

const isNot = [
  "Judgement or criticism",
  "Being told what to do",
  "A quick fix or magic cure",
  "Only for people in crisis",
];

const is = [
  "A safe, confidential conversation",
  "Guided self-understanding",
  "A space to process and heal",
  "For anyone seeking clarity",
];

export default function SafetySection() {
  return (
    <section id="safety" className="py-24 md:py-32 px-6 bg-[#F5F3EE] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#EAE4D9]/80 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-20"
        >
          <p className="text-[#6B7F71] text-[10px] tracking-[0.3em] uppercase mb-4 font-semibold">
            Transparency
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl text-[#0F1F1C]">
            What therapy is{" "}
            <span className="text-[#8fa89a] italic font-normal">(and isn&apos;t)</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-stretch">
          {/* NOT column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="p-10 md:p-14 rounded-[32px] glass-card shadow-xl shadow-[#6B7F71]/5 transition-transform duration-700 hover:-translate-y-2"
          >
            <div className="w-12 h-12 rounded-full bg-white/60 mb-8 flex items-center justify-center border border-dashed border-[#EAE4D9]">
              <X className="w-5 h-5 text-[#8fa89a]" />
            </div>
            <h3 className="font-[family-name:var(--font-playfair)] text-3xl text-[#0F1F1C] mb-8">
              Therapy is <span className="italic text-[#8fa89a]">not</span>
            </h3>
            <ul className="space-y-6">
              {isNot.map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <X className="w-5 h-5 text-[#8fa89a]/50 mt-0.5 shrink-0" />
                  <span className="text-[#6B7F71] text-[15px] font-light leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* IS column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="p-10 md:p-14 rounded-[32px] bg-gradient-to-br from-[#2F3E36] to-[#1a2e27] shadow-2xl shadow-[#2F3E36]/20 transition-transform duration-700 hover:-translate-y-2 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px]" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-full bg-white/10 mb-8 flex items-center justify-center border border-white/20">
                <Check className="w-5 h-5 text-[#EAE4D9]" />
              </div>
              <h3 className="font-[family-name:var(--font-playfair)] text-3xl text-[#EAE4D9] mb-8">
                Therapy <span className="italic text-[#8fa89a]">is</span>
              </h3>
              <ul className="space-y-6">
                {is.map((item) => (
                  <li key={item} className="flex items-start gap-4">
                    <Check className="w-5 h-5 text-[#8fa89a] mt-0.5 shrink-0" />
                    <span className="text-[#EAE4D9]/90 text-[15px] font-light leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
