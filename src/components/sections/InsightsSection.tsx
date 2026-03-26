"use client";

import { motion } from "framer-motion";

const articles = [
  {
    title: "5 Signs You Might Need Therapy (And That's Okay)",
    excerpt: "Sometimes the signs are subtle — a persistent heaviness, difficulty sleeping, or feeling disconnected...",
    category: "Self-Awareness",
    readTime: "4 min read",
    gradient: "from-[#2F3E36]/10 to-transparent",
  },
  {
    title: "What Actually Happens in a Therapy Session",
    excerpt: "If you've never been to therapy, the unknown can feel daunting. Here's what you can expect...",
    category: "Getting Started",
    readTime: "3 min read",
    gradient: "from-[#8fa89a]/20 to-transparent",
  },
  {
    title: "The Difference Between Burnout and Laziness",
    excerpt: "In a culture that glorifies hustle, it's easy to mistake burnout for a personal failing...",
    category: "Burnout",
    readTime: "5 min read",
    gradient: "from-[#EAE4D9] to-transparent",
  },
];

export default function InsightsSection() {
  return (
    <section id="insights" className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <p className="text-[#6B7F71] text-[10px] tracking-[0.3em] uppercase mb-4 font-semibold">
              Insights
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl text-[#0F1F1C]">
              Thoughts on healing
            </h2>
          </div>
          <a href="#" className="inline-block border-b border-[#6B7F71]/30 text-[#6B7F71] text-xs tracking-widest uppercase pb-1 hover:text-[#0F1F1C] hover:border-[#0F1F1C] transition-all">
            Read all articles
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="group flex flex-col rounded-[32px] glass-card overflow-hidden hover:shadow-2xl hover:shadow-[#6B7F71]/10 transition-all duration-700 hover:-translate-y-2 cursor-pointer h-full"
            >
              {/* Elegant image placeholder area */}
              <div className={`w-full h-48 bg-gradient-to-b ${article.gradient} relative overflow-hidden group-hover:scale-105 transition-transform duration-1000 ease-[0.21,0.47,0.32,0.98]`}>
                <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
              </div>
              
              <div className="p-8 flex flex-col flex-grow bg-white/40 backdrop-blur-md">
                <span className="text-[#8fa89a] text-[10px] tracking-[0.2em] font-semibold uppercase mb-4">
                  {article.category}
                </span>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-[#0F1F1C] mb-4 leading-[1.3] group-hover:text-[#6B7F71] transition-colors">
                  {article.title}
                </h3>
                <p className="text-[#6B7F71] text-[15px] font-light leading-relaxed mb-8 flex-grow">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[#6B7F71]/60 text-[11px] font-medium uppercase tracking-wider">
                    {article.readTime}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-[#EAE4D9] flex items-center justify-center text-[#6B7F71] group-hover:bg-[#2F3E36] group-hover:text-[#EAE4D9] transition-colors duration-500">
                    →
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
