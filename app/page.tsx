import { ArchitectureSection } from '@/components/architecture-section'
import { DeveloperSection } from '@/components/developer-section'
import { FeaturesSection } from '@/components/features-section'
import { HandshakeSection } from '@/components/handshake-section'
import { HeroSection } from '@/components/hero-section'
import { ProblemSection } from '@/components/problem-section'
import { RoadmapSection } from '@/components/roadmap-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <ProblemSection />
        <FeaturesSection />
        <HandshakeSection />
        <ArchitectureSection />
        <DeveloperSection />
        <RoadmapSection />
      </main>
      <SiteFooter />
    </div>
  )
}
