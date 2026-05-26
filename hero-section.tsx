"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import { ChevronDown } from "lucide-react"

function Leaf({ style, className }: { style?: React.CSSProperties; className?: string }) {
  return (
    <svg viewBox="0 0 40 60" className={className} style={style} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 2 C35 15 38 35 20 58 C2 35 5 15 20 2Z" />
      <line x1="20" y1="4" x2="20" y2="56" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
    </svg>
  )
}

function Petal({ style, className }: { style?: React.CSSProperties; className?: string }) {
  return (
    <svg viewBox="0 0 50 30" className={className} style={style} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="25" cy="15" rx="24" ry="14" />
    </svg>
  )
}

// Fewer botanicals on mobile — handled via hidden classes
const botanicals = [
  { Component: Leaf,  top: "8%",  left: "3%",   size: 24, delay: 0,   duration: 7,  rotate: 15,  opacity: 0.10, mobileHide: false },
  { Component: Petal, top: "15%", right: "5%",  size: 18, delay: 1,   duration: 9,  rotate: -25, opacity: 0.08, mobileHide: true  },
  { Component: Leaf,  top: "35%", left: "6%",   size: 16, delay: 2,   duration: 8,  rotate: 40,  opacity: 0.07, mobileHide: true  },
  { Component: Leaf,  top: "55%", right: "4%",  size: 20, delay: 0.5, duration: 10, rotate: -10, opacity: 0.09, mobileHide: false },
  { Component: Petal, top: "70%", left: "8%",   size: 14, delay: 1.5, duration: 7,  rotate: 60,  opacity: 0.06, mobileHide: true  },
  { Component: Leaf,  top: "20%", left: "12%",  size: 12, delay: 3,   duration: 11, rotate: -35, opacity: 0.05, mobileHide: true  },
  { Component: Petal, top: "80%", right: "8%",  size: 18, delay: 2,   duration: 8,  rotate: 20,  opacity: 0.07, mobileHide: true  },
  { Component: Leaf,  top: "45%", right: "10%", size: 10, delay: 0.8, duration: 12, rotate: -50, opacity: 0.05, mobileHide: true  },
]

const words1 = ["Build", "with", "God."]
const words2 = ["Bloom", "with", "Purpose."]

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] })
  const boxY   = useTransform(scrollYProgress, [0, 1], [0, 60])
  const bgY    = useTransform(scrollYProgress, [0, 1], [0, 40])
  const textY  = useTransform(scrollYProgress, [0, 1], [0, 30])

  const wordVariants = {
    hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
    visible: (i: number) => ({
      opacity: 1, y: 0, filter: "blur(0px)",
      transition: { delay: 0.4 + i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
  }

  return (
    <section ref={containerRef} className="relative min-h-screen bg-charcoal overflow-hidden flex items-center">
      <motion.div className="absolute inset-0 bg-gradient-to-br from-forest/45 via-charcoal to-charcoal pointer-events-none" style={{ y: bgY }} />
      <div className="absolute top-1/2 right-0 w-[500px] lg:w-[700px] h-[500px] lg:h-[700px] rounded-full bg-gold/8 blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] lg:w-[400px] h-[300px] lg:h-[400px] rounded-full bg-forest/20 blur-[80px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Floating botanicals — hidden on small screens */}
      {botanicals.map(({ Component, size, delay, duration, rotate, opacity, mobileHide, ...pos }, i) => (
        <motion.div
          key={i}
          className={`absolute pointer-events-none text-gold ${mobileHide ? "hidden lg:block" : ""}`}
          style={{ ...pos, opacity }}
          animate={{ y: [0, -16, 0], rotate: [rotate, rotate + 8, rotate], scale: [1, 1.05, 1] }}
          transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <Component style={{ width: size, height: size * 1.5 }} />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-16 sm:pb-24 w-full">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-20 items-center">

          {/* Copy */}
          <motion.div style={{ y: textY }} className="order-2 lg:order-1">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 border border-gold/30 text-gold/80 text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.35em] uppercase px-3 sm:px-4 py-1.5 sm:py-2 mb-6 sm:mb-8"
            >
              <span>✦</span><span>A Faith-Rooted Lifestyle Experience</span><span>✦</span>
            </motion.div>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.6 }}
              className="font-playfair text-gold text-lg sm:text-xl tracking-wider mb-2 sm:mb-3"
            >
              Builder in Bloom™
            </motion.p>

            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl xl:text-[5rem] leading-[1.07] mb-6 sm:mb-8">
              <span className="block mb-1">
                {words1.map((word, i) => (
                  <motion.span key={word} custom={i} variants={wordVariants} initial="hidden" animate="visible"
                    className="inline-block mr-2 sm:mr-3 text-cream">{word}</motion.span>
                ))}
              </span>
              <span className="block">
                {words2.map((word, i) => (
                  <motion.span key={word} custom={i + 3} variants={wordVariants} initial="hidden" animate="visible"
                    className="inline-block mr-2 sm:mr-3 text-gold italic">{word}</motion.span>
                ))}
              </span>
            </h1>

            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: 1.2 }}
              className="w-16 h-px bg-gold mb-6 sm:mb-8 origin-left" />

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.7 }}
              className="mb-6 sm:mb-8 space-y-1"
            >
              <p className="text-cream/65 text-base sm:text-lg leading-relaxed">You weren&apos;t created to merely survive.</p>
              <p className="text-cream/65 text-base sm:text-lg leading-relaxed">You were created to build, flourish, and bear fruit that lasts.</p>
            </motion.div>

            <motion.blockquote initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.7 }} className="mb-8 sm:mb-10">
              <p className="font-cormorant text-lg sm:text-xl italic text-cream/55 leading-relaxed">
                &ldquo;Unless the Lord builds the house, the builders labor in vain.&rdquo;
              </p>
              <cite className="text-gold/50 text-[10px] tracking-[0.35em] uppercase not-italic mt-2 block">— Psalm 127:1</cite>
            </motion.blockquote>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.7 }}
              className="flex flex-wrap gap-3 sm:gap-4"
            >
              <motion.a href="#pricing"
                className="relative overflow-hidden bg-gold text-charcoal px-6 sm:px-8 py-3.5 sm:py-4 font-bold text-xs tracking-[0.25em] uppercase"
                whileHover={{ y: -2, boxShadow: "0 12px 30px rgba(200,146,26,0.35)" }}
                whileTap={{ scale: 0.97 }}
              >
                <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                  animate={{ x: ["-100%", "200%"] }} transition={{ repeat: Infinity, duration: 2.5, delay: 3, ease: "easeInOut" }} />
                <span className="relative">Join The Experience</span>
              </motion.a>
              <motion.a href="#about"
                className="border border-cream/20 text-cream/65 px-6 sm:px-8 py-3.5 sm:py-4 font-medium text-xs tracking-[0.2em] uppercase hover:border-gold/50 hover:text-gold transition-all duration-300"
                whileHover={{ y: -2 }}
              >
                Learn More
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Box image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="relative flex justify-center items-center order-1 lg:order-2"
          >
            <div className="absolute inset-0 bg-gold/10 blur-[80px] scale-150 rounded-full pointer-events-none" />

            <motion.div style={{ y: boxY }} className="relative z-10 w-full max-w-sm sm:max-w-md lg:max-w-lg">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="relative rounded-lg overflow-hidden shadow-2xl border border-gold/20">
                  <Image
                    src="https://cdn.galaxy.ai/user_352mBhutU4yPxbQ0FAGlIuFa1zv/9aa5f2ecb6884c199084e852c13bb8dd.jpg"
                    alt="Builder in Bloom™ Box"
                    width={580}
                    height={387}
                    className="w-full"
                    priority
                    unoptimized
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Price badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 1.2, type: "spring", stiffness: 220, damping: 15 }}
              className="absolute -bottom-2 right-4 sm:right-6 bg-gold text-charcoal rounded-full w-20 h-20 sm:w-24 sm:h-24 flex flex-col items-center justify-center font-bold shadow-2xl z-20"
              whileHover={{ scale: 1.08, rotate: 5 }}
            >
              <span className="text-[8px] sm:text-[9px] tracking-widest uppercase">From</span>
              <span className="font-playfair text-xl sm:text-2xl font-black leading-none">$97</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-cream/25 text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ChevronDown className="w-5 h-5 text-gold/35" />
        </motion.div>
      </motion.div>
    </section>
  )
}
