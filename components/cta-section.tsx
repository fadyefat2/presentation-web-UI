"use client"

import { ArrowRight } from "lucide-react"
import { BlurReveal } from "./ui/blur-reveal"
import { MagneticButton } from "./ui/magnetic-button"

export function CTASection() {
  return (
    <section id="contact" className="relative py-32 lg:py-40">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="glass-strong relative overflow-hidden rounded-[3rem] p-12 lg:p-20">
          {/* Decorative floating elements */}
          <div className="absolute right-10 top-10 h-32 w-32 rounded-2xl bg-primary/20 blur-2xl animate-float" />
          <div className="absolute bottom-10 left-10 h-24 w-24 rounded-full bg-accent/20 blur-xl animate-float-delayed" />

          <div className="relative text-center">
            {/* Eyebrow */}
            <BlurReveal delay={0.1}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 transition-colors duration-500 hover:bg-primary/20 hover:border-primary/50">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-medium uppercase tracking-widest text-primary">
                  Limited Availability
                </span>
              </div>
            </BlurReveal>

            {/* Headline */}
            <BlurReveal delay={0.2}>
              <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground lg:text-6xl xl:text-7xl">
                Command the Room.
                <br />
                <span className="text-glow bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  Engineer Your Pitch.
                </span>
              </h2>
            </BlurReveal>

            {/* Subheadline */}
            <BlurReveal delay={0.3}>
              <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground lg:text-xl">
                Transform your executive communication into an undeniable competitive advantage. Secure a strategic consultation.
              </p>
            </BlurReveal>

            {/* CTA Buttons */}
            <BlurReveal delay={0.4}>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
                <MagneticButton intensity={0.3}>
                  <a
                    href="mailto:hello@elevate.design"
                    className="group relative flex items-center gap-3 overflow-hidden rounded-full px-8 py-4 text-base font-semibold transition-all duration-500 hover:scale-105 inline-flex"
                  >
                    <div className="absolute inset-0 rounded-full bg-primary transition-all duration-500 group-hover:bg-primary/90" />
                    <div className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 glow-accent" />
                    <span className="relative text-primary-foreground">Book a Call</span>
                    <ArrowRight className="relative h-5 w-5 text-primary-foreground transition-transform duration-500 group-hover:translate-x-1" />
                  </a>
                </MagneticButton>
                
                <MagneticButton intensity={0.2}>
                  <a
                    href="mailto:hello@elevate.design"
                    className="group flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-8 py-4 text-base font-medium text-foreground transition-all duration-500 hover:border-primary/50 hover:bg-primary/20 inline-flex"
                  >
                    <span>Send Inquiry</span>
                  </a>
                </MagneticButton>
              </div>
            </BlurReveal>

            {/* Additional info */}
            <BlurReveal delay={0.5}>
              <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span>Currently onboarding 2 visionary partners</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span>Direct principal engagement</span>
                </div>
              </div>
            </BlurReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
