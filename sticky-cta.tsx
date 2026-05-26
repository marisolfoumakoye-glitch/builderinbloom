"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function StickyCta() {
  const [visible, setVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)

    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.9)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", checkMobile)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Desktop/Tablet: vertical text on right */}
          {!isMobile && (
            <motion.div
              initial={{ x: 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 80, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="fixed bottom-24 right-0 z-40 hidden md:block"
            >
              <motion.a
                href="#pricing"
                className="flex flex-col items-center gap-1.5 bg-gold text-charcoal px-3 py-4 font-bold text-[10px] tracking-[0.2em] uppercase shadow-2xl shadow-gold/30 hover:bg-amber transition-all duration-300"
                whileHover={{ x: -2, boxShadow: "0 20px 40px rgba(200,146,26,0.35)" }}
                whileTap={{ scale: 0.97 }}
                style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
              >
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                >
                  <ArrowRight className="w-3.5 h-3.5 rotate-[-90deg]" />
                </motion.div>
                <span>Join The Experience</span>
              </motion.a>
            </motion.div>
          )}

          {/* Mobile: compact horizontal bar at bottom */}
          {isMobile && (
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
            >
              <motion.a
                href="#pricing"
                className="flex items-center justify-center gap-2 bg-gold text-charcoal py-4 font-bold text-xs tracking-[0.2em] uppercase shadow-2xl"
                whileTap={{ scale: 0.98 }}
              >
                <span>Join The Experience</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </motion.div>
          )}
        </>
      )}
    </AnimatePresence>
  )
}
