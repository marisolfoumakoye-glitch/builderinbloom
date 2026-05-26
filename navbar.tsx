"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const SHOP_URL =
  "https://shop.ingramspark.com/b/084?params=lOOs49UcsUt5O4B6otkyiVXDnKu91JZRtFGW9uvCM6d"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const navLinks = [
    { href: "#welcome", label: "Meet Daria" },
    { href: "#book", label: "The Book" },
    { href: "#about", label: "About" },
    { href: "#launch", label: "Book Launch" },
  ]

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/95 backdrop-blur-sm shadow-md py-2 sm:py-3" : "bg-transparent py-3 sm:py-4"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group shrink-0">
          <span className="text-xl sm:text-2xl group-hover:scale-110 transition-transform">🐬</span>
          <span className={cn("font-bold text-xs sm:text-sm transition-colors", scrolled ? "text-gray-900" : "text-white")}>
            Uncle D Publishing
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium hover:opacity-70 transition-opacity whitespace-nowrap",
                scrolled ? "text-gray-700" : "text-white"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block shrink-0">
          <Button
            asChild
            className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold shadow-md hover:scale-105 transition-transform text-sm"
          >
            <a href={SHOP_URL} target="_blank" rel="noopener noreferrer">
              Order Your Book Now
            </a>
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden p-1 shrink-0">
          {open ? (
            <X className={cn("h-6 w-6", scrolled ? "text-gray-900" : "text-white")} />
          ) : (
            <Menu className={cn("h-6 w-6", scrolled ? "text-gray-900" : "text-white")} />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t shadow-lg overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block py-3 text-gray-700 font-medium hover:text-sky-600 transition-colors border-b border-gray-100 last:border-0"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3">
                <Button
                  asChild
                  className="w-full bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold h-11"
                >
                  <a href={SHOP_URL} target="_blank" rel="noopener noreferrer">
                    Order Your Book Now
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
