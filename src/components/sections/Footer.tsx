"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-20 md:py-24 px-6 bg-[#0a1612] relative overflow-hidden">
      <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-[#2F3E36] to-transparent" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20">
          
          {/* Brand */}
          <div className="md:col-span-5 lg:col-span-6">
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl text-[#EAE4D9] mb-6">
              INSCAPE
            </h3>
            <p className="text-[#8fa89a] text-[15px] font-light leading-[1.8] max-w-sm">
              A clinical psychology practice by Ayushi Gupta. Creating profound, safe spaces for healing, growth, and unapologetic self-discovery.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 lg:col-span-3">
            <h4 className="text-[#6B7F71] text-[10px] tracking-[0.3em] font-semibold uppercase mb-8">
              Navigate
            </h4>
            <ul className="space-y-4">
              {[
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "How It Works", href: "#how-it-works" },
                { label: "Insights", href: "#insights" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#8fa89a] text-[15px] font-light hover:text-[#EAE4D9] transition-colors duration-500 relative group inline-block"
                  >
                    <span>{link.label}</span>
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#EAE4D9]/40 transition-all duration-500 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-[#6B7F71] text-[10px] tracking-[0.3em] font-semibold uppercase mb-8">
              Get in Touch
            </h4>
            <ul className="space-y-4 text-[#8fa89a] text-[15px] font-light">
              <li className="hover:text-[#EAE4D9] transition-colors duration-500">
                <a href="mailto:hello@inscape.in">hello@inscape.in</a>
              </li>
              <li>New Delhi, India</li>
            </ul>
            <a
              href="#intake"
              className="inline-block mt-8 px-6 py-3 rounded-full border border-[#2F3E36] text-[#EAE4D9] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#2F3E36]/50 hover:border-[#6B7F71] transition-all duration-500"
            >
              Book a Session
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#2F3E36]/40 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[#6B7F71]/60 text-[13px] font-light tracking-wide">
            © {new Date().getFullYear()} INSCAPE by Ayushi Gupta. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#6B7F71]/50" />
            <p className="text-[#6B7F71]/80 text-[13px] font-light tracking-widest italic">
              You&apos;re safe here.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
