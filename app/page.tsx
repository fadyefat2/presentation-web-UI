import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturedProjects } from "@/components/featured-projects"
import { ProcessTimeline } from "@/components/process-timeline"
import { BeforeAfter } from "@/components/before-after"
import { MetricsSection } from "@/components/metrics-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Scene } from "@/components/ui/scene"
import { AmbientCursor } from "@/components/ui/ambient-cursor"

import { Parallax } from "@/components/ui/parallax"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background ambient glow effects */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <Parallax offset={150}>
          <div className="absolute left-1/4 top-1/4 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[150px] animate-pulse-glow" />
        </Parallax>
        <Parallax offset={-100}>
          <div className="absolute right-1/4 bottom-1/4 h-[500px] w-[500px] translate-x-1/2 translate-y-1/2 rounded-full bg-accent/15 blur-[120px] animate-pulse-glow" style={{ animationDelay: '-2s' }} />
        </Parallax>
        <Parallax offset={200}>
          <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px] animate-pulse-glow" style={{ animationDelay: '-4s' }} />
        </Parallax>
      </div>
      
      <AmbientCursor />
      
      <div className="relative z-10 flex flex-col gap-12">
        <Navigation />
        <Scene>
          <HeroSection />
        </Scene>
        <Scene>
          <FeaturedProjects />
        </Scene>
        <Scene>
          <ProcessTimeline />
        </Scene>
        <Scene>
          <BeforeAfter />
        </Scene>
        <Scene>
          <MetricsSection />
        </Scene>
        <Scene>
          <TestimonialsSection />
        </Scene>
        <Scene>
          <CTASection />
        </Scene>
        <Footer />
      </div>
    </main>
  )
}
