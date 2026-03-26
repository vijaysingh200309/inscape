"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 bg-[#F5F3EE] relative overflow-hidden">
      {/* Soft decorative elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#EAE4D9]/50 rounded-full blur-[100px] -z-10" />
      
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Portrait Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex justify-center lg:justify-end relative"
          >
            {/* Halo Gradient */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,#EAE4D9_0%,transparent_70%)] blur-[20px] -z-10" />
            
            <div className="relative group">
              <div className="w-80 h-[400px] md:w-[400px] md:h-[500px] rounded-[200px] bg-[#2F3E36] flex items-end justify-center overflow-hidden shadow-2xl shadow-[#6B7F71]/10 transition-transform duration-700 ease-out group-hover:-translate-y-2 relative">
                <Image
                  src="/ayushi.jpg"
                  alt="Ayushi Gupta"
                  fill
                  className="object-cover opacity-95 transition-transform duration-1000 group-hover:scale-105"
                  sizes="(max-width: 768px) 320px, 400px"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 text-center pb-12 w-full bg-gradient-to-t from-[#0F1F1C] via-[#0F1F1C]/40 to-transparent pt-32">
                  <p className="text-[#EAE4D9]/90 text-[12px] tracking-[0.3em] font-medium uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    Ayushi Gupta
                  </p>
                </div>
              </div>
              {/* Outer stroke element floating */}
              <div className="absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] rounded-[200px] border border-[#6B7F71]/20 -z-10 transition-all duration-1000 group-hover:inset-0 group-hover:w-full group-hover:h-full group-hover:border-[#6B7F71]/40" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="max-w-xl"
          >
            <div className="mb-10">
              <p className="text-[#6B7F71] text-[10px] tracking-[0.3em] uppercase mb-5 font-semibold">
                Your Therapist
              </p>
              <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl text-[#0F1F1C] mb-4 leading-none">
                Ayushi Gupta
              </h2>
              <p className="inline-block px-4 py-1.5 rounded-full bg-[#EAE4D9] text-[#2F3E36] text-[11px] tracking-widest font-medium uppercase">
                RCI Licensed Clinical Psychologist
              </p>
            </div>

            <div className="space-y-6 text-[#2F3E36]/80 text-[17px] leading-[1.8] font-light">
              <p>
                I believe that therapy is not about
                &ldquo;fixing&rdquo; someone — it&apos;s about creating a space
                where you can finally breathe, be heard, and begin to understand
                the patterns that shape your life.
              </p>
              <p>
                My approach is warm, non-judgmental, and grounded in empathy. I
                work with young adults navigating anxiety, burnout,
                relationships, and the quiet struggles that often go unspoken.
              </p>
              <p className="pl-6 border-l-2 border-[#6B7F71]/30 text-[#0F1F1C] font-medium italic mt-8">
                If you&apos;re here, it means some part of you is ready. That
                takes courage — and I honour that.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              {["Anxiety & Stress", "Burnout", "Self-Growth", "Relational Patterns"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full border border-[#EAE4D9] text-[#6B7F71] text-[13px] hover:bg-[#EAE4D9]/50 transition-colors"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
