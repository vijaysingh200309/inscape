"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface GuidedIntakeProps {
  preselectedFeeling?: string;
}

const step1Options = [
  { id: "overwhelmed", label: "Overwhelmed", icon: "🌊" },
  { id: "anxious", label: "Anxious or restless", icon: "⚡" },
  { id: "numb", label: "Numb or disconnected", icon: "🌫️" },
  { id: "sad", label: "Sad or low", icon: "🌧️" },
  { id: "unsure", label: "Not sure, just off", icon: "🍃" },
];

const step2Options = [
  { id: "anxiety", label: "Managing anxiety", icon: "🧘" },
  { id: "relationships", label: "Navigating relationships", icon: "💛" },
  { id: "self-worth", label: "Building self-worth", icon: "✨" },
  { id: "grief", label: "Processing grief or loss", icon: "🕊️" },
  { id: "direction", label: "Finding direction", icon: "🧭" },
];

const step3Options = [
  { id: "listening", label: "A space to just be heard", icon: "🤲" },
  { id: "guided", label: "Gentle guidance & tools", icon: "🗝️" },
  { id: "understanding", label: "Understanding my patterns", icon: "🔍" },
  { id: "healing", label: "A healing relationship", icon: "🌿" },
];

interface IntakeState {
  feeling: string;
  support: string;
  space: string;
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
}

export default function GuidedIntake({
  preselectedFeeling,
}: GuidedIntakeProps) {
  const [step, setStep] = useState(0);
  const [state, setState] = useState<IntakeState>({
    feeling: preselectedFeeling || "",
    support: "",
    space: "",
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const titles = [
    "How have you been feeling lately?",
    "What would you like support with?",
    "What kind of space are you looking for?",
    "Let\u2019s take the next step together.",
  ];

  const handleOptionSelect = (key: keyof IntakeState, value: string) => {
    setState((prev) => ({ ...prev, [key]: value }));
    setTimeout(() => setStep((s) => s + 1), 600);
  };

  const handleInputChange = (key: keyof IntakeState, value: string) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    console.log("Intake data:", state);
    setSubmitted(true);
  };

  const renderOptions = (
    options: { id: string; label: string; icon: string }[],
    key: keyof IntakeState
  ) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
      {options.map((option, index) => (
        <motion.button
          key={option.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          whileHover={{ y: -2, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleOptionSelect(key, option.id)}
          className={`group flex items-center p-5 rounded-2xl transition-all duration-500 cursor-pointer text-left overflow-hidden relative ${
            state[key] === option.id
              ? "bg-[#2F3E36] text-[#EAE4D9] shadow-lg shadow-[#2F3E36]/20 border border-[#2F3E36]"
              : "glass-card hover:shadow-xl hover:shadow-[#6B7F71]/10 text-[#0F1F1C]"
          }`}
        >
          {state[key] !== option.id && (
            <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          )}
          <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center text-xl mr-4 transition-colors duration-500 ${state[key] === option.id ? 'bg-white/10' : 'bg-white/50 border border-[#EAE4D9]/50'}`}>
            {option.icon}
          </div>
          <span className="relative z-10 text-[15px] font-medium tracking-wide">{option.label}</span>
        </motion.button>
      ))}
    </div>
  );

  if (submitted) {
    return (
      <section id="intake" className="py-32 px-6 bg-gradient-to-b from-[#EAE4D9]/40 to-[#F5F3EE]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="max-w-2xl mx-auto text-center glass-card p-16 rounded-[40px]"
        >
          <div className="w-20 h-20 mx-auto rounded-full bg-[#2F3E36]/5 flex items-center justify-center text-4xl mb-8">
            🌿
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl text-[#0F1F1C] mb-6">
            Thank you for sharing that.
          </h2>
          <p className="text-[#6B7F71] text-lg font-light mb-4 leading-relaxed max-w-md mx-auto">
            Taking the first step isn&apos;t easy — but it matters. Your courage is seen and acknowledged.
          </p>
          <p className="text-[#6B7F71]/80 text-sm font-medium tracking-widest uppercase mt-8">
            We&apos;ll be in touch soon.
          </p>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="intake" className="py-24 md:py-32 px-6 bg-gradient-to-b from-[#F5F3EE] to-[#EAE4D9]/40 relative overflow-hidden">
      {/* Decorative blurs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/40 blur-[100px] rounded-full point-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#6B7F71]/5 blur-[120px] rounded-full point-events-none" />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Progress Timeline */}
        <div className="flex justify-center items-center gap-3 mb-16">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center">
              <div
                className={`transition-all duration-700 ease-[0.21,0.47,0.32,0.98] ${
                  i === step
                    ? "w-12 h-1.5 bg-[#2F3E36] rounded-full"
                    : i < step
                    ? "w-4 h-1.5 bg-[#6B7F71] rounded-full"
                    : "w-4 h-1.5 bg-[#6B7F71]/20 rounded-full"
                }`}
              />
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
            transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl text-[#0F1F1C] text-center mb-12">
              {titles[step]}
            </h2>

            {step === 0 && renderOptions(step1Options, "feeling")}
            {step === 1 && renderOptions(step2Options, "support")}
            {step === 2 && renderOptions(step3Options, "space")}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-xl mx-auto"
              >
                <div className="glass-card rounded-[32px] p-8 md:p-12 space-y-6">
                  <p className="text-center text-[#2F3E36] text-[15px] font-light mb-8 italic leading-relaxed">
                    &ldquo;Thank you for sharing that. Leaving this form is the next small step. We'll handle the rest.&rdquo;
                  </p>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] text-[#6B7F71] mb-2 tracking-[0.2em] uppercase font-semibold">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={state.name}
                        onChange={(e) =>
                          handleInputChange("name", e.target.value)
                        }
                        className="w-full px-5 py-4 rounded-2xl bg-white/50 border border-[#EAE4D9] text-[#0F1F1C] text-[15px] focus:outline-none focus:ring-2 focus:ring-[#6B7F71]/30 focus:bg-white transition-all shadow-inner"
                        placeholder="What should we call you?"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] text-[#6B7F71] mb-2 tracking-[0.2em] uppercase font-semibold">
                          Email
                        </label>
                        <input
                          type="email"
                          value={state.email}
                          onChange={(e) =>
                            handleInputChange("email", e.target.value)
                          }
                          className="w-full px-5 py-4 rounded-2xl bg-white/50 border border-[#EAE4D9] text-[#0F1F1C] text-[15px] focus:outline-none focus:ring-2 focus:ring-[#6B7F71]/30 focus:bg-white transition-all shadow-inner"
                          placeholder="Your email"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] text-[#6B7F71] mb-2 tracking-[0.2em] uppercase font-semibold">
                          Phone <span className="text-[#6B7F71]/50 lowercase tracking-normal font-normal">(optional)</span>
                        </label>
                        <input
                          type="tel"
                          value={state.phone}
                          onChange={(e) =>
                            handleInputChange("phone", e.target.value)
                          }
                          className="w-full px-5 py-4 rounded-2xl bg-white/50 border border-[#EAE4D9] text-[#0F1F1C] text-[15px] focus:outline-none focus:ring-2 focus:ring-[#6B7F71]/30 focus:bg-white transition-all shadow-inner"
                          placeholder="+91"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-[#6B7F71] mb-2 tracking-[0.2em] uppercase font-semibold">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={state.preferredDate}
                        onChange={(e) =>
                          handleInputChange("preferredDate", e.target.value)
                        }
                        className="w-full px-5 py-4 rounded-2xl bg-white/50 border border-[#EAE4D9] text-[#0F1F1C] text-[15px] focus:outline-none focus:ring-2 focus:ring-[#6B7F71]/30 focus:bg-white transition-all shadow-inner"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleSubmit}
                      className="w-full mt-6 py-5 rounded-2xl bg-gradient-to-r from-[#2F3E36] to-[#1a2e27] text-[#EAE4D9] text-[13px] tracking-[0.15em] uppercase font-medium transition-all duration-500 hover:shadow-xl hover:shadow-[#2F3E36]/20 cursor-pointer"
                    >
                      Book Your First Session
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Back button */}
        {step > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-12"
          >
            <button
              onClick={() => setStep((s) => s - 1)}
              className="group inline-flex items-center gap-2 text-[#6B7F71] text-sm hover:text-[#2F3E36] transition-colors cursor-pointer"
            >
              <span className="transition-transform group-hover:-translate-x-1">←</span>
              Take a step back
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
