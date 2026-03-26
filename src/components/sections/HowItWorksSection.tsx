"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Reach Out",
    description:
      "Take the first step by sharing a little about what you're going through. No pressure, no judgement — just a gentle hello.",
    icon: "✉️",
  },
  {
    number: "02",
    title: "First Session",
    description:
      "We'll meet in a safe, confidential space. This is about getting to know each other and understanding what you need.",
    icon: "🤝",
  },
  {
    number: "03",
    title: "Ongoing Support",
    description:
      "Together, we'll work through things at your pace. Healing isn't linear — and you won't be doing it alone.",
    icon: "🌿",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 px-6 bg-gradient-to-b from-white to-[#F5F3EE] relative overflow-hidden">
      {/* Soft background noise */}
      <div className="absolute inset-0 bg-noise opacity-50" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-24"
        >
          <p className="text-[#6B7F71] text-[10px] tracking-[0.3em] uppercase mb-4 font-semibold">
            The Process
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl text-[#0F1F1C]">
            How therapy works
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connecting gradient line */}
          <div className="hidden md:block absolute top-[60px] left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-[#6B7F71]/30 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="relative text-center group"
              >
                <div className="relative z-10 p-6 flex flex-col items-center">
                  <div className="w-[120px] h-[120px] mx-auto mb-8 rounded-full border border-[#EAE4D9] bg-[#F5F3EE]/80 backdrop-blur-md flex items-center justify-center text-4xl shadow-xl shadow-[#6B7F71]/5 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-[#6B7F71]/10 transition-all duration-700 relative">
                    <span className="relative z-10 group-hover:scale-110 transition-transform duration-500 ease-out">{step.icon}</span>
                    <div className="absolute inset-2 border border-dashed border-[#6B7F71]/20 rounded-full group-hover:rotate-45 transition-transform duration-1000 ease-[0.21,0.47,0.32,0.98]" />
                  </div>
                  
                  <span className="text-[#8fa89a] font-[family-name:var(--font-playfair)] text-sm italic mb-4 block">
                    Step {step.number}
                  </span>
                  <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-[#0F1F1C] mb-4">
                    {step.title}
                  </h3>
                  <p className="text-[#6B7F71] text-[15px] font-light leading-relaxed max-w-sm mx-auto">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
