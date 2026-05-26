"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const forItems = [
  "Knows God has called them to build something meaningful",
  "Is tired of inconsistency and overwhelm",
  "Wants structure without burnout",
  "Desires spiritual growth alongside personal growth",
  "Craves accountability and community",
  "Wants to become healthy while building",
  "Is ready to bloom in every area of life",
]

const audienceTypes = [
  "Creator", "Entrepreneur", "Coach", "Ministry Leader",
  "Visionary", "Someone rebuilding after a difficult season",
]

export function AboutSection() {
  return (
    <>
      {/* ── What Is BiB ── */}
      <section id="about" className="bg-forest py-24 lg:py-32 overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Copy */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-gold/60 text-[10px] tracking-[0.4em] uppercase font-bold mb-4">What Is</p>
              <h2 className="font-playfair text-4xl lg:text-5xl text-cream leading-tight mb-6">
                A Builder in Bloom™
              </h2>
              <div className="w-12 h-px bg-gold mb-8" />
              <p className="text-cream/80 text-lg leading-relaxed mb-6">
                A Builder in Bloom is someone who actively constructs their life, work, and
                legacy with intention — laying a firm foundation in faith while cultivating
                the habits, health, and creativity that allow them to flourish.
              </p>
              <p className="text-cream/65 leading-relaxed mb-10">
                Just as God causes deserts to bloom and barren places to flourish,
                we believe He can do the same in you.
              </p>
              <blockquote className="border-l-2 border-gold/40 pl-6">
                <p className="font-cormorant text-xl italic text-cream/70 leading-relaxed">
                  &ldquo;The wilderness and the dry land shall be glad; the desert shall
                  rejoice and blossom abundantly…&rdquo;
                </p>
                <cite className="text-gold/55 text-[10px] tracking-[0.35em] uppercase not-italic mt-3 block">
                  — Isaiah 35:1–2
                </cite>
              </blockquote>
            </motion.div>

            {/* Product flat-lay image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative overflow-hidden shadow-2xl">
                <Image
                  src="https://cdn.galaxy.ai/user_352mBhutU4yPxbQ0FAGlIuFa1zv/acae2f67f3d843238298c7642f6b9c15.webp"
                  alt="Builder in Bloom box contents — journals, planner, cards and more"
                  width={700}
                  height={525}
                  className="w-full object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="font-cormorant text-cream text-xl italic leading-snug">
                    &ldquo;This is more than a box. More than a community. More than motivation.&rdquo;
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-full h-full border border-gold/20 pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Who It's For ── */}
      <section id="who-for" className="bg-cream py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-gold text-[10px] tracking-[0.4em] uppercase font-bold mb-4">Your Invitation</p>
            <h2 className="font-playfair text-4xl lg:text-5xl text-charcoal mb-5">Who This Is For</h2>
            <div className="w-16 h-px bg-gold mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-3 mb-16">
            {forItems.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-center gap-4 p-4 hover:bg-parchment transition-colors duration-300 group"
              >
                <div className="w-7 h-7 rounded-full bg-forest/10 group-hover:bg-forest flex items-center justify-center shrink-0 transition-colors duration-300">
                  <span className="text-gold text-xs group-hover:text-cream transition-colors">✦</span>
                </div>
                <p className="text-charcoal/75 leading-relaxed text-sm md:text-base">
                  The person who <strong className="text-charcoal font-semibold">{item}</strong>
                </p>
              </motion.div>
            ))}
          </div>

          {/* Audience tags */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-parchment p-10 text-center"
          >
            <p className="font-cormorant text-charcoal/65 text-xl italic mb-8">Whether you&apos;re a…</p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {audienceTypes.map((type) => (
                <span key={type}
                  className="border border-forest/20 text-forest text-xs px-5 py-2.5 tracking-wider font-medium hover:bg-forest hover:text-cream hover:border-forest transition-all duration-300 cursor-default"
                >
                  {type}
                </span>
              ))}
            </div>
            <div className="w-12 h-px bg-gold mx-auto mb-6" />
            <p className="font-playfair text-2xl lg:text-3xl text-forest italic">There is room for you here.</p>
          </motion.div>
        </div>
      </section>
    </>
  )
}
