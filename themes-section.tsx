"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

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
      "Daria begins her journey feeling like something is wrong with her because her tail fin is smaller than the others. Through wisdom and encouragement, she learns that being different can mean being uniquely powerful.",
    takeaway: "What makes you different may be the very thing that makes you shine.",
  },
  {
    emoji: "💪",
    gradient: "from-orange-400 to-red-500",
    cardBg: "bg-gradient-to-br from-orange-50 to-red-50",
    border: "border-orange-200",
    title: "Courage Grows Through Perseverance",
    description:
      "Even when Daria struggles and faces storms, she keeps going. Her story teaches children that bravery is not the absence of fear — it is choosing to keep swimming, keep trying, and keep believing.",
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
      "At the center of the story is a bold dream: to jump over a rainbow. What first sounds impossible becomes the very thing Daria rises into — encouraging children to imagine and believe their dreams matter.",
    takeaway: "Sometimes the biggest dreams begin with the smallest believer.",
  },
]

export function ThemesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section
      id="themes"
      ref={ref}
      className="py-20 px-4"
      style={{
        background: "linear-gradient(160deg, #1e3a5f 0%, #1e3a8a 40%, #312e81 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sky-400 font-semibold uppercase tracking-widest text-sm mb-3">
            For Little Dreamers and Big Hearts
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Themes Families Will{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Love & Remember
            </span>
          </h2>
          <p className="text-blue-200 mt-4 max-w-2xl mx-auto">
            Every page of Daria&apos;s story carries a message that resonates long after the last
            word is read.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {THEMES.map((theme, i) => (
            <motion.div
              key={theme.title}
              className={`${theme.cardBg} border ${theme.border} rounded-2xl p-6 space-y-4 hover:scale-105 hover:-translate-y-1 transition-all duration-200 shadow-lg`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${theme.gradient} flex items-center justify-center text-2xl shadow-md`}
              >
                {theme.emoji}
              </div>
              <h3 className="font-bold text-gray-900 text-lg leading-tight">{theme.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{theme.description}</p>
              <div className="pt-3 border-t border-gray-200">
                <p
                  className={`text-sm font-semibold bg-gradient-to-r ${theme.gradient} bg-clip-text text-transparent italic`}
                >
                  &ldquo;{theme.takeaway}&rdquo;
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
