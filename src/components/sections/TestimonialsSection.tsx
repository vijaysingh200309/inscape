"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "I walked in feeling broken. She helped me see I was just human. That shift changed everything.",
    initials: "A.R.",
    context: "After 6 months of therapy",
  },
  {
    quote:
      "For the first time, I felt truly heard. No judgement, no rush — just space to be myself.",
    initials: "S.K.",
    context: "Working through burnout",
  },
  {
    quote:
      "I didn't think therapy was for people like me. Turns out, it was exactly what I needed.",
    initials: "M.P.",
    context: "Navigating life transitions",
  },
  {
    quote:
      "She doesn't give you answers — she helps you find your own. That's what makes it real.",
    initials: "P.D.",
    context: "Managing anxiety",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 md:py-32 px-6 bg-[#EAE4D9]/30 relative overflow-hidden">
      {/* Decorative radial blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/40 blur-[150px] pointer-events-none rounded-full" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center mb-16"
        >
          <p className="text-[#6B7F71] text-[10px] tracking-[0.3em] uppercase mb-4 font-semibold">
            Kind Words
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl text-[#0F1F1C]">
            From those who&apos;ve walked this path
          </h2>
        </motion.div>

        <div className="relative px-4">
          <div className="glass-card rounded-[40px] p-10 md:p-16 text-center max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[400px]">
            {/* Elegant Quotation Mark */}
            <svg className="w-16 h-16 text-[#6B7F71]/20 mb-10" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="w-full"
              >
                <p className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl text-[#0F1F1C] leading-[1.6] mb-12 italic font-light">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </p>
                <div className="inline-flex flex-col items-center">
                  <p className="text-[#2F3E36] text-[13px] tracking-widest font-semibold uppercase mb-1">
                    {testimonials[current].initials}
                  </p>
                  <p className="text-[#8fa89a] text-[13px] font-light italic">
                    {testimonials[current].context}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Luxury Navigation Controls */}
          <div className="flex justify-center items-center gap-8 mt-12">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-[#EAE4D9]/80 flex items-center justify-center text-[#6B7F71] hover:bg-white hover:shadow-lg hover:-translate-x-1 transition-all duration-500 cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-700 ease-[0.21,0.47,0.32,0.98] cursor-pointer ${
                    i === current
                      ? "w-8 bg-[#2F3E36]"
                      : "w-2 bg-[#6B7F71]/30 hover:bg-[#6B7F71]/60"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-[#EAE4D9]/80 flex items-center justify-center text-[#6B7F71] hover:bg-white hover:shadow-lg hover:translate-x-1 transition-all duration-500 cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
