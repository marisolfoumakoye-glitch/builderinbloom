"use client"

import { motion } from "framer-motion"

const finalTiers = [
  { emoji: "🌱", name: "Seed Builder Box™", price: "$97", href: "#" },
  { emoji: "🌿", name: "Bloom Builder Experience™", price: "$197", href: "#" },
  { emoji: "🌳", name: "Canopy Builder Collective™", price: "$397", href: "#" },
]

export function CtaFooter() {
  return (
    <>
      {/* ── Final CTA ── */}
      <section className="relative bg-forest py-20 lg:py-36 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/40 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <p className="text-gold/60 text-[10px] tracking-[0.45em] uppercase mb-4">
              Your Next Step
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-6xl text-cream leading-tight mb-6">
              It&apos;s Time to Stop
              <br />
              Delaying.
              <br />
              <em className="text-gold">Start Building.</em>
            </h2>
            <div className="w-16 h-px bg-gold mx-auto mb-8" />
            <p className="text-cream/65 text-base sm:text-xl leading-relaxed mb-10 sm:mb-12 max-w-2xl mx-auto">
              The Builder in Bloom™ experience is here to help you build what God placed in
              your hands — one brick and one bloom at a time.
            </p>

            {/* Tier grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto mb-10 sm:mb-12">
              {finalTiers.map((tier, i) => (
                <motion.a
                  key={tier.name}
                  href={tier.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-cream/8 border border-cream/15 hover:bg-cream/15 hover:border-gold/50 p-4 sm:p-5 transition-all duration-300 group flex sm:flex-col items-center sm:items-start gap-3 sm:gap-0 text-left sm:text-left"
                >
                  <span className="text-2xl sm:text-3xl sm:block sm:mb-2">{tier.emoji}</span>
                  <div>
                    <p className="text-cream/80 text-xs font-medium mb-0.5 sm:mb-1 tracking-wide">
                      {tier.name}
                    </p>
                    <p className="font-playfair text-xl sm:text-2xl text-gold font-bold">{tier.price}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.a
              href="#pricing"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="inline-block bg-gold text-charcoal px-8 sm:px-12 py-4 sm:py-5 font-bold text-sm tracking-[0.25em] uppercase hover:bg-amber transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-gold/25"
            >
              Choose Your Experience
            </motion.a>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-8 text-cream/40 text-sm px-4"
            >
              Questions? You&apos;re not alone in this. We&apos;re here to help you choose the right path.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-charcoal py-10 px-4 sm:px-6 border-t border-cream/5 pb-20 md:pb-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <p className="font-playfair text-cream/80 text-lg mb-1">Builder in Bloom™</p>
            <p className="font-cormorant italic text-gold/60 text-sm">
              Bloom Boldly. Build Bravely. Believe Bigger.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {["Seed Builder Box™", "Bloom Builder Experience™", "Canopy Builder Collective™"].map((name) => (
              <a
                key={name}
                href="#pricing"
                className="text-cream/40 hover:text-gold text-xs tracking-wider transition-colors"
              >
                {name}
              </a>
            ))}
          </div>

          <p className="text-cream/30 text-xs">
            © 2025 Builder in Bloom™. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  )
}
