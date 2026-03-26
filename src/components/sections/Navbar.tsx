"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Insights", href: "#insights" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[0.21,0.47,0.32,0.98] ${
          scrolled ? "py-4" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div
            className={`flex items-center justify-between transition-all duration-700 ease-[0.21,0.47,0.32,0.98] ${
              scrolled
                ? "bg-[#F5F3EE]/90 backdrop-blur-xl border border-[#0F1F1C]/10 shadow-lg shadow-[#0F1F1C]/5 rounded-full px-6 py-3"
                : "bg-[#0F1F1C]/60 backdrop-blur-[10px] border border-white/5 shadow-sm rounded-full px-6 py-3"
            }`}
          >
            <a
              href="#hero"
              className={`font-[family-name:var(--font-playfair)] text-xl tracking-widest transition-colors duration-500 ml-2 ${
                scrolled ? "text-[#0F1F1C]" : "text-[#EAE4D9]"
              }`}
            >
              INSCAPE
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-10">
              <div className="flex items-center gap-10 mr-4">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`text-[11px] tracking-[0.2em] font-semibold uppercase transition-all duration-500 hover:opacity-100 ${
                      scrolled ? "text-[#6B7F71] hover:text-[#0F1F1C]" : "text-[#EAE4D9]/80 hover:text-[#EAE4D9]"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <a
                href="#intake"
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-500 cursor-pointer ${
                  scrolled
                    ? "bg-[#2F3E36] text-[#EAE4D9] shadow-md shadow-[#2F3E36]/20 hover:-translate-y-0.5"
                    : "border border-white/20 text-[#EAE4D9] bg-white/5 backdrop-blur-md hover:bg-white/10 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-white/5"
                }`}
              >
                Book a Session
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden transition-colors duration-500 cursor-pointer p-2 ${
                scrolled ? "text-[#0F1F1C]" : "text-[#EAE4D9]"
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="fixed inset-0 z-40 bg-[#F5F3EE]/95 pt-32 px-6 md:hidden flex flex-col items-center"
          >
            <div className="flex flex-col gap-8 items-center w-full max-w-sm mt-12">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="text-[#0F1F1C] text-3xl font-[family-name:var(--font-playfair)]"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: navLinks.length * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="w-full mt-10"
              >
                <a
                  href="#intake"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center w-full py-5 rounded-full bg-gradient-to-r from-[#2F3E36] to-[#1a2e27] text-[#EAE4D9] text-[13px] tracking-[0.2em] font-semibold uppercase shadow-xl shadow-[#2F3E36]/10"
                >
                  Book a Session
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
