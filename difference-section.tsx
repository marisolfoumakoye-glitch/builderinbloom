"use client"

import React from "react"
import { motion } from "framer-motion"
import { Heart, Shield, Users, Zap, Activity, Star } from "lucide-react"

interface ValueItem {
  icon: React.ElementType
  title: string
  description: string
}

const values: ValueItem[] = [
  {
    icon: Heart,
    title: "Your Whole Health Matters",
    description:
      "Spiritual, emotional, and physical health are honored here — not sacrificed on the altar of hustle and productivity.",
  },
  {
    icon: Shield,
    title: "Integrity in Building",
    description:
      "We build with intention, integrity, and stewardship — not shortcuts. What's built here is meant to last.",
  },
  {
    icon: Users,
    title: "You Don't Build Alone",
    description:
      "A thriving community of faith-driven builders walking alongside you, holding you accountable every step.",
  },
  {
    icon: Star,
    title: "Obedience Over Outcomes",
    description:
      "Who you become while building matters just as much as what you build. Obedience and character are first.",
  },
  {
    icon: Zap,
    title: "Structure That Frees",
    description:
      "Practical rhythms, habits, and planning tools that create momentum without burning you out.",
  },
  {
    icon: Activity,
    title: "Faith-First Foundation",
    description:
      "God is not an afterthought — He is the foundation, the architect, and the sustainer of everything we build.",
  },
]

export function DifferenceSection() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold text-[10px] tracking-[0.4em] uppercase font-bold mb-4">
            Set Apart
          </p>
          <h2 className="font-playfair text-4xl lg:text-5xl text-charcoal mb-5">
            What Makes Builder in Bloom™ Different
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mb-6" />
          <p className="text-charcoal/60 text-lg max-w-2xl mx-auto leading-relaxed">
            There are plenty of business communities. Plenty of productivity tools. Plenty of
            motivational spaces. But Builder in Bloom™ was designed differently.
          </p>
        </motion.div>

        {/* Value cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-parchment hover:bg-forest p-6 cursor-default transition-all duration-400 hover:shadow-xl hover:shadow-forest/20 hover:-translate-y-1"
            >
              <div className="w-11 h-11 bg-forest/10 group-hover:bg-cream/10 rounded-full flex items-center justify-center mb-4 transition-colors duration-300">
                <Icon className="w-5 h-5 text-forest group-hover:text-cream transition-colors duration-300" />
              </div>
              <h3 className="font-playfair text-lg text-charcoal group-hover:text-cream mb-2 transition-colors duration-300">
                {title}
              </h3>
              <p className="text-charcoal/60 group-hover:text-cream/75 text-sm leading-relaxed transition-colors duration-300">
                {description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quote strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 bg-forest p-8 md:p-10 text-center"
        >
          <p className="font-cormorant text-2xl lg:text-3xl italic text-cream/85 leading-relaxed">
            We are building with intention, with integrity, with stewardship —
            <br className="hidden md:block" />
            and with God.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
