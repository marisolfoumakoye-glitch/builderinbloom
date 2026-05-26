"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"

const SHOP_URL =
  "https://shop.ingramspark.com/b/084?params=lOOs49UcsUt5O4B6otkyiVXDnKu91JZRtFGW9uvCM6d"

interface Theme {
  emoji: string
  gradient: string
  cardBg: string
  border: string
  title: string
  description: string
  takeaway: string
}

const THEMES: Theme[] = [
  {
    emoji: "⭐",
    gradient: "from-sky-400 to-blue-600",
    cardBg: "bg-gradient-to-br from-sky-50 to-blue-50",
    border: "border-sky-200",
    title: "Different Can Be Powerful",
    description:
      "Daria begins her journey feeling like something is wrong with her because her tail fin is smaller. Through wisdom and encouragement, she learns that being different can mean being uniquely powerful.",
    takeaway: "What makes you different may be the very thing that makes you shine.",
  },
  {
    emoji: "💪",
    gradient: "from-orange-400 to-red-500",
    cardBg: "bg-gradient-to-br from-orange-50 to-red-50",
    border: "border-orange-200",
    title: "Courage Grows Through Perseverance",
    description:
      "Even when Daria struggles and faces storms, she keeps going. Her story teaches children that bravery is not the absence of fear — it is choosing to keep swimming and keep believing.",
    takeaway: "Big dreams are reached one brave try at a time.",
  },
  {
    emoji: "🤝",
    gradient: "from-purple-400 to-pink-500",
    cardBg: "bg-gradient-to-br from-purple-50 to-pink-50",
    border: "border-purple-200",
    title: "Encouragement & Friendship Matter",
    description:
      "Grandma Lola, Tiki, and Chompy remind Daria that support and love can help us rise when self-doubt tries to hold us down. This theme shows children the beauty of kindness.",
    takeaway: "With love, support, and courage, children can do amazing things.",
  },
  {
    emoji: "🌈",
    gradient: "from-yellow-400 to-orange-400",
    cardBg: "bg-gradient-to-br from-yellow-50 to-orange-50",
    border: "border-yellow-200",
    title: "Dreams Are Worth Believing In",
    description:
      "At the center of the story is a bold dream: to jump over a rainbow. What first sounds impossible becomes the very thing Daria rises into — encouraging children to imagine and believe.",
    takeaway: "Sometimes the biggest dreams begin with the smallest believer.",
  },
]

export function BookShowcase() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section
      id="book"
      ref={ref}
      className="py-16 sm:py-20 px-4 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f0f9ff 50%, #e0f2fe 100%)" }}
    >
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-sky-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-indigo-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-10 sm:mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sky-500 font-semibold uppercase tracking-widest text-xs sm:text-sm mb-2">
            A Story That Inspires
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
            A Colorful Underwater Adventure{" "}
            <span className="bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent">
              for Little Dreamers
            </span>
          </h2>
          <p className="text-gray-500 mt-3 sm:mt-4 max-w-2xl mx-auto text-base sm:text-lg px-2">
            Follow Daria as she learns that different is powerful, perseverance matters, and
            sometimes the impossible is only the beginning.
          </p>
        </motion.div>

        {/* Theme Cards — 1 col mobile, 2 col tablet, 4 col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {THEMES.map((theme, i) => (
            <motion.div
              key={theme.title}
              className={`${theme.cardBg} border ${theme.border} rounded-2xl p-5 sm:p-6 space-y-4 hover:scale-105 hover:-translate-y-1 transition-all duration-200 shadow-lg`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${theme.gradient} flex items-center justify-center text-xl sm:text-2xl shadow-md`}
              >
                {theme.emoji}
              </div>
              <h3 className="font-bold text-gray-900 text-base sm:text-lg leading-tight">
                {theme.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{theme.description}</p>
              <div className="pt-3 border-t border-gray-200">
                <p className={`text-sm font-semibold bg-gradient-to-r ${theme.gradient} bg-clip-text text-transparent italic`}>
                  &ldquo;{theme.takeaway}&rdquo;
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-10 sm:mt-14 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Button
            asChild
            size="lg"
            className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold shadow-xl shadow-yellow-500/30 hover:scale-105 transition-transform text-sm sm:text-base px-8 sm:px-10 h-11 sm:h-12 w-full sm:w-auto"
          >
            <a href={SHOP_URL} target="_blank" rel="noopener noreferrer">
              📚 Order Your Book Now
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
