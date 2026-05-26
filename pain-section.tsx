"use client"

import { motion } from "framer-motion"

const painPoints = [
  "overwhelmed with ideas,",
  "exhausted from trying to do it all,",
  "spiritually disconnected while building,",
  "inconsistent, no structure or order",
  "stuck in cycles of starting and stopping,",
  "or quietly wondering if you even have what it takes.",
]

export function PainSection() {
  return (
    <section className="bg-parchment py-20 lg:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-24 items-center">

          {/* Left: headline */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold text-[10px] tracking-[0.4em] uppercase font-bold mb-4">
              Be honest with yourself
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight mb-6">
              But somewhere along
              <br />the way, maybe
              <br /><em className="text-forest">you became…</em>
            </h2>
            <div className="w-12 h-px bg-gold mb-8" />
            <p className="text-charcoal/65 text-base sm:text-lg leading-relaxed max-w-md">
              You weren&apos;t created to merely survive. You were created to build, flourish,
              and bear fruit that lasts.
            </p>
          </motion.div>

          {/* Right: pain points */}
          <div className="space-y-3">
            {painPoints.map((point, i) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex items-start gap-4 bg-cream/50 hover:bg-cream border-l-2 border-gold/25 hover:border-gold p-4 transition-all duration-300"
              >
                <span className="text-gold/60 group-hover:text-gold text-base mt-0.5 shrink-0 transition-colors">◆</span>
                <p className="text-charcoal/75 group-hover:text-charcoal leading-relaxed text-sm sm:text-base transition-colors">
                  {point}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* "More than a box" — centred dark block */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-20 lg:mt-24 max-w-4xl mx-auto"
        >
          <div className="bg-charcoal p-8 sm:p-10 md:p-14 relative overflow-hidden text-center">
            <div className="absolute top-0 left-0 w-64 h-64 bg-forest/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-gold/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

            <div className="relative z-10">
              <p className="font-cormorant text-xl sm:text-2xl lg:text-3xl italic text-cream/75 leading-snug mb-1">
                This is more than a box.
              </p>
              <p className="font-cormorant text-xl sm:text-2xl lg:text-3xl italic text-cream/75 leading-snug mb-1">
                More than a community.
              </p>
              <p className="font-cormorant text-xl sm:text-2xl lg:text-3xl italic text-cream/75 leading-snug mb-8">
                More than motivation.
              </p>

              <div className="w-12 h-px bg-gold mx-auto mb-8" />

              <p className="text-cream/65 text-sm sm:text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
                This is a faith-rooted lifestyle and transformational experience for creators,
                visionaries, leaders, and builders who want to grow spiritually, personally,
                and creatively while building a life that honors God.
              </p>

              <blockquote>
                <p className="font-cormorant text-lg sm:text-xl italic text-gold/80 leading-relaxed">
                  &ldquo;Unless the Lord builds the house, the builders labor in vain.&rdquo;
                </p>
                <cite className="text-cream/35 text-[10px] tracking-[0.35em] uppercase not-italic mt-2 block">
                  — Psalm 127:1
                </cite>
              </blockquote>
            </div>
          </div>
        </motion.div>

        {/* Pivot statement — "God" on its own emphatic line */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-16 lg:mt-20 text-center max-w-3xl mx-auto"
        >
          <div className="w-px h-12 lg:h-14 bg-gold/25 mx-auto mb-8 lg:mb-10" />

          <p className="font-cormorant text-2xl sm:text-3xl lg:text-4xl italic text-forest leading-relaxed mb-8">
            You don&apos;t have to build burned out.
            <br />You don&apos;t have to bloom alone.
            <br />You don&apos;t have to strive to prove your worth.
          </p>

          <div className="w-16 h-px bg-gold mx-auto my-8" />

          {/* Each phrase on its own line — "God" anchors the final line alone */}
          <div className="font-playfair text-xl sm:text-2xl lg:text-3xl text-charcoal leading-loose space-y-2">
            <p>
              You can build with <em className="text-gold">peace.</em>
            </p>
            <p>
              Build with <em className="text-gold">purpose.</em>
            </p>
            <p>
              Build with <em className="text-gold">God.</em>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
