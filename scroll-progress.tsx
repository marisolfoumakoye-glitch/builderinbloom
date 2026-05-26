"use client"

import { useScroll, motion } from "framer-motion"

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[200] origin-left"
      style={{
        scaleX: scrollYProgress,
        background: "linear-gradient(90deg, #C8921A, #D4A830, #C8921A)",
      }}
    />
  )
}
