"use client";

import { motion } from "framer-motion";

const feelings = [
  {
    id: "overthinking",
    emoji: "🌀",
    label: "Overthinking constantly",
    description: "Your mind won't quiet down",
  },
  {
    id: "exhausted",
    emoji: "🍂",
    label: "Feeling emotionally exhausted",
    description: "Everything feels like too much",
  },
  {
    id: "burnout",
    emoji: "🔥",
    label: "Stress or burnout",
    description: "You're running on empty",
  },
  {
    id: "difficult",
    emoji: "🌧️",
    label: "Going through something difficult",
    description: "Life feels heavy right now",
  },
  {
    id: "self-growth",
    emoji: "🌱",
    label: "Trying to understand myself better",
    description: "You want to grow and heal",
  },
];

interface InteractiveSectionProps {
  onFeelingSelect: (feeling: string) => void;
}

export default function InteractiveSection({
  onFeelingSelect,
}: InteractiveSectionProps) {
  const handleSelect = (id: string) => {
    onFeelingSelect(id);
    const el = document.getElementById("intake");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="feelings" className="relative py-24 md:py-32 px-6 bg-[#F5F3EE] overflow-hidden">
      {/* Soft radial backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff_0%,transparent_100%)] opacity-80" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#EAE4D9]/40 rounded-full blur-[100px] -z-10" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-20"
        >
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl text-[#0F1F1C] mb-6 leading-tight">
            What brings you here today?
          </h2>
          <p className="text-[#6B7F71] text-lg font-light tracking-wide">
            There&apos;s no wrong answer. Take your time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {feelings.map((feeling, index) => (
            <motion.button
              key={feeling.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(feeling.id)}
              className="group text-left p-8 rounded-3xl glass-card transition-all duration-500 cursor-pointer overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-full bg-[#F5F3EE] border border-[#EAE4D9] flex items-center justify-center text-2xl mb-6 shadow-xs group-hover:scale-110 transition-transform duration-500 ease-out">
                  {feeling.emoji}
                </div>
                <h3 className="text-[#0F1F1C] font-medium mb-3 text-lg leading-snug">
                  {feeling.label}
                </h3>
                <p className="text-[#6B7F71] text-sm font-light leading-relaxed">
                  {feeling.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Gentle nudge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 1 }}
          className="text-center mt-20"
        >
          <p className="inline-block px-6 py-2 rounded-full border border-[#EAE4D9]/60 text-[#6B7F71] text-sm italic font-light glass-panel">
            &ldquo;You&apos;re safe here.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
