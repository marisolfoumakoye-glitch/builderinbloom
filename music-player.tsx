"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, Pause, Music } from "lucide-react"

const MUSIC_URL =
  "https://cdn.galaxy.ai/user_352mBhutU4yPxbQ0FAGlIuFa1zv/7a09abc87bf143c89fe52ef310fc9ea8.wav"

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [showLabel, setShowLabel] = useState(true)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => setShowLabel(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  const toggle = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
    } else {
      audioRef.current.volume = 0.35
      audioRef.current.play().catch(() => {})
    }
    setPlaying(!playing)
    setHasInteracted(true)
    setShowLabel(false)
  }

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3">
      <audio ref={audioRef} src={MUSIC_URL} loop preload="none" />

      {/* Tooltip */}
      <AnimatePresence>
        {showLabel && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.4 }}
            className="bg-charcoal/90 backdrop-blur-sm border border-gold/25 px-3 py-1.5 shadow-xl"
          >
            <p className="text-cream/80 text-xs whitespace-nowrap tracking-wide">
              🎵 Play background music
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button */}
      <div className="relative">
        {/* Pulsing rings when playing */}
        {playing && (
          <>
            <span className="absolute inset-0 rounded-full bg-gold/30 animate-ping" />
            <span
              className="absolute inset-0 rounded-full bg-gold/15 animate-ping"
              style={{ animationDelay: "0.4s" }}
            />
          </>
        )}

        <motion.button
          onClick={toggle}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative w-14 h-14 bg-charcoal border-2 border-gold/40 hover:border-gold rounded-full flex items-center justify-center shadow-2xl shadow-black/40 transition-colors duration-300"
          title={playing ? "Pause music" : "Play music"}
        >
          {playing ? (
            /* Animated waveform bars */
            <div className="flex items-end gap-[3px]">
              {[1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  className="w-[3px] bg-gold rounded-full"
                  animate={{ height: ["6px", "14px", "4px", "12px", "8px"] }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.7,
                    delay: i * 0.12,
                    ease: "easeInOut",
                    repeatType: "mirror",
                  }}
                  style={{ height: "8px" }}
                />
              ))}
            </div>
          ) : (
            <Music className="w-5 h-5 text-gold" />
          )}
        </motion.button>
      </div>
    </div>
  )
}
