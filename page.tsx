import { NavBar } from "@/components/nav-bar"
import { HeroSection } from "@/components/hero-section"
import { PainSection } from "@/components/pain-section"
import { StatsSection } from "@/components/stats-section"
import { AboutSection } from "@/components/about-section"
import { PricingSection } from "@/components/pricing-section"
import { DifferenceSection } from "@/components/difference-section"
import { ManifestoSection } from "@/components/manifesto-section"
import { CtaFooter } from "@/components/cta-footer"
import { MusicPlayer } from "@/components/music-player"
import { ScrollProgress } from "@/components/scroll-progress"
import { StickyCta } from "@/components/sticky-cta"

export default function Home() {
  return (
    <main>
      {/* Global floating UI */}
      <ScrollProgress />
      <MusicPlayer />
      <StickyCta />

      {/* Page sections */}
      <NavBar />
      <HeroSection />
      <PainSection />
      <StatsSection />
      <AboutSection />
      <PricingSection />
      <DifferenceSection />
      <ManifestoSection />
      <CtaFooter />
    </main>
  )
}
