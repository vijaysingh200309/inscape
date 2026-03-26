"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Anxiety & Stress",
    description: "Learn to navigate the overwhelm and find moments of calm amidst the chaos. We work together to understand your triggers and build resilience.",
    icon: "🌊",
    color: "from-[#F5F3EE] to-[#EAE4D9]"
  },
  {
    title: "Overthinking",
    description: "Break free from the exhausting cycle of rumination. Discover how to quiet the noise and trust yourself again.",
    icon: "🌀",
    color: "from-[#F5F3EE] to-[#EAE4D9]"
  },
  {
    title: "Burnout",
    description: "When you've been running on empty for too long, therapy helps you reconnect with what matters and rebuild sustainable balance.",
    icon: "🔥",
    color: "from-[#EAE4D9] to-[#d6cfc2]"
  },
  {
    title: "Emotional Regulation",
    description: "Understand your emotional landscape. Learn to feel your feelings without being overwhelmed by them.",
    icon: "🌿",
    color: "from-[#F5F3EE] to-[#EAE4D9]"
  },
  {
    title: "Personal Growth",
    description: "Explore who you are becoming. Therapy isn't just for crisis — it's for anyone seeking deeper self-understanding.",
    icon: "🌱",
    color: "from-[#F5F3EE] to-[#EAE4D9]"
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-20"
        >
          <p className="text-[#6B7F71] text-[10px] tracking-[0.3em] uppercase mb-4 font-semibold">
            Areas of Support
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl text-[#0F1F1C]">
            What I can help with
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className={`group flex flex-col p-8 md:p-10 rounded-[32px] bg-gradient-to-br ${service.color} border border-white/50 hover:shadow-2xl hover:shadow-[#6B7F71]/10 transition-all duration-700 ease-out hover:-translate-y-2`}
            >
              <div className="w-16 h-16 rounded-2xl bg-white/60 shadow-sm border border-white flex items-center justify-center text-3xl mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 ease-out">
                {service.icon}
              </div>
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-[#0F1F1C] mb-4">
                {service.title}
              </h3>
              <p className="text-[#6B7F71] text-[15px] font-light leading-relaxed flex-grow">
                {service.description}
              </p>
            </motion.div>
          ))}
          
          {/* Decorative Callout Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: services.length * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex flex-col p-8 md:p-10 rounded-[32px] bg-[#2F3E36] text-[#EAE4D9] justify-center text-center group transition-all duration-700 hover:shadow-xl hover:-translate-y-2"
          >
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl mb-4 text-white">
              Something else?
            </h3>
            <p className="text-[#8fa89a] text-[15px] font-light leading-relaxed mb-8">
              Healing isn't one-size-fits-all. If your struggle isn't listed here, we can still explore it together.
            </p>
            <a href="#intake" className="inline-block px-6 py-3 rounded-full border border-[#8fa89a]/40 text-xs tracking-[0.2em] uppercase font-medium hover:bg-white/10 transition-colors">
              Let's Talk
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
