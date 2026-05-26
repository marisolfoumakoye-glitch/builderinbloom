"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const lines = [
  { text: "We are Builders in Bloom.", accent: true },
  { text: "We don't just stack bricks — we lay foundations in faith.", accent: false },
  { text: "We don't just dream — we design, we do, we dedicate it all to God's glory.", accent: false },
  { text: "We build with both hands:", accent: true },
  { text: "One hand planting seeds of vision, the other securing the walls of purpose.", accent: false },
  { text: "We honor the process — the planting, the pruning, and the flourishing.", accent: false },
  { text: "We choose fruit over flash. Legacy over trends. Stewardship over striving.", accent: true },
  { text: "We are not afraid of small beginnings.", accent: false },
  { text: "We bloom because we are rooted in the One who makes all things grow.", accent: false },
  { text: "And what we build will last.", accent: true },
]

function ManifestoLine({ text, accent, index }: { text: string; accent: boolean; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.06, ease: "easeOut" }}
    >
      <motion.p
        className={
          accent
            ? "font-cormorant text-2xl lg:text-3xl xl:text-4xl text-gold italic leading-relaxed"
            : "font-cormorant text-xl lg:text-2xl text-cream/65 italic leading-relaxed"
        }
        whileHover={accent ? { scale: 1.01, color: "#D4A830" } : {}}
        transition={{ duration: 0.2 }}
      >
        {text}
      </motion.p>
      {accent && <div className="w-8 h-px bg-gold/30 mt-3 mb-1" />}
    </motion.div>
  )
}

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [-30, 30])

  return (
    <section ref={sectionRef} className="relative bg-charcoal py-24 lg:py-36 overflow-hidden">
      {/* Parallax background layers */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-gradient-to-br from-forest/25 via-transparent to-transparent pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-tl from-gold/4 via-transparent to-transparent pointer-events-none" />

      {/* Decorative large text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-playfair text-[20vw] font-black text-cream/[0.02] pointer-events-none select-none leading-none whitespace-nowrap">
        BLOOM
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="text-gold/55 text-[10px] tracking-[0.45em] uppercase mb-4">Our Declaration</p>
          <h2 className="font-playfair text-4xl lg:text-5xl text-cream mb-5">
            The Builder in Bloom Manifesto
          </h2>
          <div className="w-16 h-px bg-gold mx-auto" />
        </motion.div>

        {/* Lines */}
        <div className="space-y-5">
          {lines.map((line, i) => (
            <ManifestoLine key={i} text={line.text} accent={line.accent} index={i} />
          ))}
        </div>

        {/* Closing flourish */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <div className="w-px h-12 bg-gold/30 mx-auto mb-6" />
          <motion.span
            className="text-gold text-4xl inline-block"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          >
            ✦
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}
