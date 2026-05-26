"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md shadow-xl border-b border-gold/20"
          : "bg-gradient-to-b from-charcoal/80 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo — SVG flower + brand text matching your brand identity */}
          <a href="#" className="flex items-center gap-2.5 group">
            {/* Flower SVG matching the hibiscus from your brand */}
            <svg width="28" height="28" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
              {/* Petals */}
              <ellipse cx="30" cy="14" rx="7" ry="13" fill="#C8921A" transform="rotate(0 30 30)" />
              <ellipse cx="30" cy="14" rx="7" ry="13" fill="#C8921A" transform="rotate(72 30 30)" />
              <ellipse cx="30" cy="14" rx="7" ry="13" fill="#D4A830" transform="rotate(144 30 30)" />
              <ellipse cx="30" cy="14" rx="7" ry="13" fill="#C8921A" transform="rotate(216 30 30)" />
              <ellipse cx="30" cy="14" rx="7" ry="13" fill="#D4A830" transform="rotate(288 30 30)" />
              {/* Center */}
              <circle cx="30" cy="30" r="8" fill="#1C1510" />
              <circle cx="30" cy="30" r="4" fill="#C8921A" />
              {/* Stem */}
              <path d="M30 46 Q26 52 24 58" stroke="#C8921A" strokeWidth="2" strokeLinecap="round" fill="none" />
              <path d="M27 52 Q22 51 20 49" stroke="#C8921A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            </svg>

            <div className="flex flex-col leading-none">
              <span className="font-playfair text-cream text-sm sm:text-base lg:text-[17px] font-bold tracking-[0.12em] uppercase group-hover:text-gold transition-colors duration-200">
                Builder in Bloom™
              </span>
              <span className="text-gold/55 text-[7px] sm:text-[8px] tracking-[0.2em] uppercase mt-[3px] hidden sm:block">
                Bloom Boldly. Build Bravely. Believe Bigger.
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {["About", "Experience", "Pricing"].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.3 }}
                className="font-nunito text-cream/80 hover:text-gold text-sm tracking-widest uppercase transition-colors duration-200"
              >
                {item}
              </motion.a>
            ))}
            <motion.a
              href="#pricing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-gold hover:bg-amber text-charcoal font-nunito font-bold text-sm px-5 py-2.5 rounded-full tracking-widest uppercase transition-all duration-200 shadow-lg hover:shadow-gold/30 hover:scale-105"
            >
              Join Now
            </motion.a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-cream p-2 -mr-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-0.5 bg-cream transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 bg-cream transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-cream transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-charcoal/98 border-t border-gold/20 overflow-hidden"
          >
            <div className="px-6 py-5 flex flex-col gap-4">
              {["About", "Experience", "Pricing"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="font-nunito text-cream/80 hover:text-gold text-sm tracking-widest uppercase transition-colors py-1 border-b border-white/5"
                >
                  {item}
                </a>
              ))}
              <a
                href="#pricing"
                onClick={() => setMenuOpen(false)}
                className="bg-gold text-charcoal font-nunito font-bold text-sm px-5 py-3 rounded-full tracking-widest uppercase text-center mt-2"
              >
                Join Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
