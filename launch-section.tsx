"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

const SHOP_URL =
  "https://shop.ingramspark.com/b/084?params=lOOs49UcsUt5O4B6otkyiVXDnKu91JZRtFGW9uvCM6d"

const FLOATING = [
  { emoji: "🐬", top: "10%", left: "3%",  duration: 3   },
  { emoji: "🌈", top: "15%", left: "88%", duration: 3.5 },
  { emoji: "⭐", top: "65%", left: "5%",  duration: 2.5 },
  { emoji: "✨", top: "72%", left: "87%", duration: 4   },
  { emoji: "💙", top: "40%", left: "2%",  duration: 3   },
  { emoji: "🎉", top: "45%", left: "91%", duration: 3.2 },
]

export function LaunchSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section
      id="launch"
      ref={ref}
      className="relative py-20 sm:py-24 px-4 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0ea5e9 0%, #2563eb 35%, #7c3aed 70%, #db2777 100%)",
      }}
    >
      {/* Rainbow stripes */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-500 via-orange-400 via-yellow-400 via-green-500 via-blue-400 to-violet-600" />
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-violet-600 via-blue-400 via-green-500 via-yellow-400 via-orange-400 to-red-500" />
      <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400/10 via-transparent to-pink-400/10 pointer-events-none" />

      {/* Floating emojis — hidden on very small screens to avoid clutter */}
      {FLOATING.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl sm:text-3xl opacity-20 select-none pointer-events-none hidden sm:block"
          style={{ top: item.top, left: item.left }}
          animate={{ y: [-12, 12, -12], rotate: [-10, 10, -10] }}
          transition={{ duration: item.duration, repeat: Infinity, delay: i * 0.3 }}
        >
          {item.emoji}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-white/80 font-semibold uppercase tracking-widest text-xs sm:text-sm mb-4">
            Celebrate the Launch
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
            A Story Filled With{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Heart, Hope &amp;
            </span>
            <br />
            <span className="bg-gradient-to-r from-pink-300 to-yellow-300 bg-clip-text text-transparent">
              Rainbow-Sized Dreams
            </span>
          </h2>
        </motion.div>

        <motion.p
          className="text-blue-100 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed px-2"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Join us as we celebrate the launch of a story filled with heart, hope, and rainbow-sized
          dreams. This is more than a book launch — it is an invitation for children and families to
          believe that courage can grow, differences can become strengths, and every child carries
          something special inside them.
        </motion.p>

        {/* Single yellow CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          <Button
            asChild
            size="lg"
            className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold shadow-2xl shadow-yellow-500/30 hover:scale-105 transition-transform text-sm sm:text-base px-8 sm:px-10 h-11 sm:h-12 w-full sm:w-auto"
          >
            <a href={SHOP_URL} target="_blank" rel="noopener noreferrer">
              <Star className="h-4 w-4 mr-2" />
              Order Your Book Now
            </a>
          </Button>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          className="flex flex-wrap gap-3 sm:gap-6 justify-center pt-2"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          {["🐬 Daria's Story", "🌈 Ages 4 and Up", "✨ Beautifully Illustrated", "📚 Uncle D Publishing"].map(
            (item) => (
              <span key={item} className="text-white/70 text-xs sm:text-sm font-medium">
                {item}
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  )
}
