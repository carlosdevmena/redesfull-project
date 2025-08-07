import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { StatsSection } from "@/components/stats-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { CommunitySection } from "@/components/community-section"
import { Footer } from "@/components/footer"
import { PricingSection } from "@/components/pricing-section"
import { BusinessSection } from "@/components/business-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <StatsSection />
        <HowItWorksSection />
        <PricingSection />
        <BusinessSection />
        <CommunitySection />
      </main>
      <Footer />
    </div>
  )
}
