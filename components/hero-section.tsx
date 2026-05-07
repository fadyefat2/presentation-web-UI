"use client"

import { ArrowDown } from "lucide-react"
import { BlurReveal } from "./ui/blur-reveal"
import { MagneticButton } from "./ui/magnetic-button"
import { Parallax } from "./ui/parallax"
import { ScrollText } from "./ui/scroll-text"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 lg:px-8">
      {/* Floating Presentation Slides */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        {/* Main floating slide */}
        <Parallax offset={80} className="absolute right-[10%] top-[20%]">
          <div className="animate-float">
            <div className="glass glow-primary h-48 w-80 overflow-hidden rounded-2xl transition-transform duration-1000 ease-out hover:scale-105 lg:h-64 lg:w-[450px]">
              <img 
                src="/api/image/hero1" 
                alt="Presentation slide 1" 
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Parallax>

        {/* Secondary floating slide */}
        <Parallax offset={120} className="absolute left-[5%] top-[35%]">
          <div className="animate-float-delayed">
            <div className="glass h-36 w-64 overflow-hidden rounded-2xl opacity-70 transition-transform duration-1000 ease-out hover:scale-105 hover:opacity-100 lg:h-48 lg:w-80">
              <img 
                src="/api/image/hero2" 
                alt="Presentation slide 2" 
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Parallax>

        {/* Third floating slide */}
        <Parallax offset={60} className="absolute bottom-[20%] right-[15%]">
          <div className="animate-float-slow">
            <div className="glass h-32 w-56 overflow-hidden rounded-2xl opacity-60 transition-transform duration-1000 ease-out hover:scale-105 hover:opacity-100 lg:h-40 lg:w-72">
              <img 
                src="/api/image/hero3" 
                alt="Presentation slide 3" 
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Parallax>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Eyebrow */}
        <BlurReveal delay={0.2}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 transition-colors hover:bg-primary/20 hover:border-primary/50">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium uppercase tracking-widest text-primary">
              Executive Communication Design
            </span>
          </div>
        </BlurReveal>

        {/* Main Headline */}
        <ScrollText>
          <BlurReveal delay={0.4} duration={1.2}>
            <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
              <span className="block">Architects of High-Impact</span>
              <span className="block text-glow bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Visual Strategy
              </span>
            </h1>
          </BlurReveal>
        </ScrollText>

        {/* Subheadline */}
        <ScrollText>
          <BlurReveal delay={0.6}>
            <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg text-muted-foreground lg:text-xl">
              We design narrative-driven presentations that shape executive decisions. 
              Translating complex data into cinematic storytelling for startups, enterprises, and visionaries.
            </p>
          </BlurReveal>
        </ScrollText>

        {/* CTA Buttons */}
        <BlurReveal delay={0.8}>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <MagneticButton intensity={0.4}>
              <a
                href="#contact"
                className="group relative overflow-hidden rounded-full px-8 py-4 text-base font-semibold transition-all duration-500 hover:scale-105 inline-block"
              >
                <div className="absolute inset-0 rounded-full bg-primary transition-all duration-500 group-hover:bg-primary/90" />
                <div className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 glow-accent" />
                <span className="relative text-primary-foreground">Start Your Project</span>
              </a>
            </MagneticButton>
            
            <MagneticButton intensity={0.2}>
              <a
                href="#work"
                className="group flex items-center gap-2 rounded-full px-8 py-4 text-base font-medium text-foreground transition-all duration-500 hover:text-primary hover:bg-white/5"
              >
                <span>View Portfolio</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-1" />
              </a>
            </MagneticButton>
          </div>
        </BlurReveal>
      </div>

      {/* Scroll Indicator */}
      <BlurReveal delay={1} className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Scroll
          </span>
          <div className="h-12 w-px bg-gradient-to-b from-primary/50 to-transparent" />
        </div>
      </BlurReveal>
    </section>
  )
}
