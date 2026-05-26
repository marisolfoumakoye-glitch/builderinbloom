"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

const DARIA_IMAGE =
  "https://galaxy-prod.tlcdn.com/gen/user_352mBhutU4yPxbQ0FAGlIuFa1zv/c50e760b-5297-4d72-a9da-2bf3afe6b882.png"

export function WelcomeSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section
      id="welcome"
      ref={ref}
      className="py-16 sm:py-20 px-4 bg-gradient-to-b from-sky-50 to-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Daria image — large, natural, with glow */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full max-w-[340px] sm:max-w-[400px] md:max-w-full"
          >
            {/* Soft glow behind Daria */}
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-300/30 via-sky-300/20 to-transparent rounded-3xl blur-2xl scale-105" />

            <img
              src={DARIA_IMAGE}
              alt="Daria the Dolphin — Meet Daria"
              className="relative w-full h-auto rounded-3xl shadow-2xl shadow-sky-300/40 object-cover"
            />

            {/* Sparkle accents */}
            <motion.span
              className="absolute top-4 right-4 text-2xl select-none pointer-events-none"
              animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            >✨</motion.span>
            <motion.span
              className="absolute bottom-6 left-4 text-xl select-none pointer-events-none"
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: 1 }}
            >💧</motion.span>
            <motion.span
              className="absolute top-1/2 -right-2 text-2xl select-none pointer-events-none"
              animate={{ x: [-3, 3, -3], rotate: [-10, 10, -10] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            >🌊</motion.span>
          </motion.div>
        </motion.div>

        {/* Welcome text */}
        <motion.div
          className="space-y-5 text-center md:text-left"
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div>
            <p className="text-sky-500 font-semibold uppercase tracking-widest text-xs sm:text-sm mb-3">
              Welcome to Coral Bay
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              Meet Daria, the Dolphin Who{" "}
              <span className="bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent">
                Dared to Dream
              </span>
            </h2>
          </div>

          <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
            Welcome to the world of Daria, the young dolphin who dared to believe she could do
            something no one else had ever done before — jump over a rainbow.
          </p>

          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            This inspiring story reminds children that setbacks do not define them, differences are
            not weaknesses, and courage grows one brave step at a time. Through colorful underwater
            adventures, loving encouragement, and unforgettable friendship, this book offers a
            message parents will love and children will remember.
          </p>

          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            Inspired by a story of resilience and hope, this beautiful book invites children and
            families into a world where bravery grows, friendship matters, and impossible dreams
            become possible.
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center md:justify-start pt-1">
            {["Ages 4 and Up", "Beautifully Illustrated", "Family Favourite"].map((tag) => (
              <span
                key={tag}
                className="bg-sky-100 text-sky-700 text-xs sm:text-sm font-semibold px-3 sm:px-4 py-1.5 rounded-full border border-sky-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
