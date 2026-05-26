"use client"

import { useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import Image from "next/image"
import { Check, Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface Tier {
  emoji: string
  name: string
  tagline: string
  price: string
  description: string
  imageUrl: string
  imageAlt: string
  items: string[]
  transformation: string
  cta: string
  scripture: string | null
  highlight: boolean
  forQuote: string
  purchaseUrl: string
}

const tiers: Tier[] = [
  {
    emoji: "🌱",
    name: "The Seed Builder Box™",
    tagline: "Planted with Purpose",
    price: "$97",
    description: "For the builder who is ready to begin again with faith, clarity, and intentionality.",
    imageUrl: "https://cdn.galaxy.ai/user_352mBhutU4yPxbQ0FAGlIuFa1zv/88858d37b44c425bac2772881b31e43e.webp",
    imageAlt: "Seed Builder Box — journal, planner, tote bag, declaration cards and more",
    items: [
      "Builder in Bloom Tote Bag",
      "Rooted Builder Journal",
      "Personalized Pen",
      "Builder in Bloom Planner",
      "Scripture & Declaration Cards",
      '"Preparation for the In-Between" Printed Guide',
      "Builder in Bloom Manifesto",
      "Personal Welcome Letter from Marisol",
    ],
    transformation: "You'll walk away feeling spiritually grounded, encouraged, and ready to build intentionally with God at the center.",
    cta: "Join the Seed Builder Experience",
    scripture: null,
    highlight: false,
    forQuote: "Just give me what I need to get started — I'll implement.",
    purchaseUrl: "https://growglowdaily.myflodesk.com/seedbuilderbox",
  },
  {
    emoji: "🌿",
    name: "The Bloom Builder Experience™",
    tagline: "Rooted in Growth",
    price: "$197",
    description: "For the builder ready to stop circling and start building consistently with God.",
    imageUrl: "https://cdn.galaxy.ai/user_352mBhutU4yPxbQ0FAGlIuFa1zv/b1bd1f961d784c3c9b90d9814aa70fab.webp",
    imageAlt: "Bloom Builder Experience — box contents including mini course, workbook, habit tracker",
    items: [
      "Everything in the Seed Builder Box +",
      "Builder in Bloom Mini Course",
      "Live Builder Workshop",
      "Prayer & Reflection Workbook",
      "Bloom Habit Tracker",
      "Vision Mapping Sheets",
      "Exclusive Worship Playlist",
      "Access to a Live Virtual Session",
    ],
    transformation: "You'll gain direction, structure, healthy rhythms, and the momentum needed to finally move forward consistently.",
    cta: "Join the Bloom Builder Experience",
    scripture: "The righteous will flourish like the palm tree… — Psalm 92:12",
    highlight: true,
    forQuote: "I need structure and instruction so I can follow through.",
    purchaseUrl: "https://growglowdaily.myflodesk.com/bloombuilderexperience",
  },
  {
    emoji: "🌳",
    name: "The Canopy Builder Collective™",
    tagline: "Built to Flourish",
    price: "$397",
    description: "A 12-week transformational experience for faith-driven builders ready to flourish.",
    imageUrl: "https://cdn.galaxy.ai/user_352mBhutU4yPxbQ0FAGlIuFa1zv/12ff60da4d7344be8ae99dbc1e339191.jpg",
    imageAlt: "Canopy Builder Collective — full box contents spread out flat lay",
    items: [
      "Everything in Bloom Builder Experience +",
      "12 Weekly Live Coaching Sessions",
      "Accountability & Growth Challenges",
      "Bible Study & Devotionals",
      "Creator Coworking Sessions",
      "Wellness & Discipline Support",
      "Prayer & Encouragement",
      "Community & Networking",
      "Planning & Reflection Resources",
    ],
    transformation: "You'll stop building alone and start flourishing with clarity, accountability, faith, structure, and community.",
    cta: "Join the Canopy Builder Collective",
    scripture: "Planted in the house of the Lord, they will flourish… — Psalm 92:13",
    highlight: false,
    forQuote: "I'm ready to be supported while I build — I want momentum that lasts.",
    purchaseUrl: "https://growglowdaily.myflodesk.com/canopybuildercollective",
  },
]

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 20 })
  const springY = useSpring(y, { stiffness: 150, damping: 20 })
  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleMouseLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div ref={cardRef} style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
      className={cn("transform-gpu", className)}
    >
      {children}
    </motion.div>
  )
}

export function PricingSection() {
  return (
    <section id="pricing" className="bg-parchment py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold text-[10px] tracking-[0.4em] uppercase font-bold mb-4">Choose Your Path</p>
          <h2 className="font-playfair text-4xl lg:text-5xl text-charcoal mb-5">Choose Your Builder Experience</h2>
          <div className="w-16 h-px bg-gold mx-auto mb-6" />
          <p className="text-charcoal/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Every experience includes the physical Seed Builder Box — a curated collection of
            faith-rooted tools designed to help you build with God at the center.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 xl:gap-8 items-start">
          {tiers.map((tier, i) => (
            <motion.div key={tier.name}
              initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: "easeOut" }}
            >
              <TiltCard className={cn(
                "relative flex flex-col bg-cream overflow-hidden cursor-default",
                tier.highlight
                  ? "ring-2 ring-forest shadow-2xl shadow-forest/25 lg:scale-[1.03]"
                  : "shadow-lg shadow-charcoal/10 hover:shadow-xl hover:shadow-charcoal/15 transition-shadow duration-300"
              )}>
                {/* Popular badge */}
                {tier.highlight && (
                  <div className="relative bg-forest text-cream text-[10px] tracking-[0.3em] uppercase font-bold text-center py-2.5 overflow-hidden">
                    <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      animate={{ x: ["-100%", "200%"] }} transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }} />
                    <span className="relative flex items-center justify-center gap-2">
                      <Star className="w-3 h-3 fill-gold text-gold" />
                      Most Popular
                      <Star className="w-3 h-3 fill-gold text-gold" />
                    </span>
                  </div>
                )}

                {/* Product image — fixed height container with direct img rendering */}
                <div className="relative w-full overflow-hidden bg-parchment" style={{ height: "240px" }}>
                  <motion.div className="absolute inset-0" whileHover={{ scale: 1.06 }} transition={{ duration: 0.5 }}>
                    <img
                      src={tier.imageUrl}
                      alt={tier.imageAlt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
                    <div>
                      <span className="text-2xl">{tier.emoji}</span>
                      <p className="font-cormorant text-cream/85 italic text-sm mt-0.5">{tier.tagline}</p>
                    </div>
                    <motion.span className="font-playfair text-3xl text-gold font-bold"
                      animate={{ scale: [1, 1.06, 1] }} transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                    >
                      {tier.price}
                    </motion.span>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-playfair text-xl text-charcoal mb-2">{tier.name}</h3>
                  <p className="text-charcoal/55 text-sm leading-relaxed mb-5">{tier.description}</p>

                  <div className="bg-parchment border-l-2 border-gold/40 p-3 mb-5">
                    <p className="font-cormorant text-charcoal/70 text-sm italic">&ldquo;{tier.forQuote}&rdquo;</p>
                  </div>

                  <ul className="space-y-2 mb-6 flex-1">
                    {tier.items.map((item) => (
                      <motion.li key={item} className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                      >
                        <Check className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                        <span className="text-charcoal/70 text-sm leading-snug">{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className={cn("p-4 mb-4", tier.highlight ? "bg-forest/10 border border-forest/15" : "bg-parchment")}>
                    <p className="text-[10px] font-bold text-forest uppercase tracking-wider mb-1.5">✨ Your Transformation</p>
                    <p className="text-charcoal/70 text-sm leading-relaxed">{tier.transformation}</p>
                  </div>

                  {tier.scripture && (
                    <p className="font-cormorant italic text-forest/65 text-sm text-center mb-4 leading-snug">
                      &ldquo;{tier.scripture}&rdquo;
                    </p>
                  )}

                  <motion.a href={tier.purchaseUrl}
                    className={cn(
                      "relative overflow-hidden block text-center px-6 py-4 text-xs font-bold tracking-[0.18em] uppercase",
                      tier.highlight ? "bg-forest text-cream" : "bg-gold text-charcoal"
                    )}
                    whileHover={{ y: -2, boxShadow: tier.highlight ? "0 8px 25px rgba(44,74,34,0.35)" : "0 8px 25px rgba(200,146,26,0.35)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
                      initial={{ x: "-100%" }} whileHover={{ x: "200%" }} transition={{ duration: 0.6 }} />
                    <span className="relative">{tier.cta}</span>
                  </motion.a>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-center text-charcoal/45 text-sm mt-12 font-cormorant italic text-lg"
        >
          Every tier includes the physical Builder in Bloom™ box shipped right to your door.
        </motion.p>
      </div>
    </section>
  )
}
