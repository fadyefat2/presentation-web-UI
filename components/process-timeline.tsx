"use client"

import { MessageSquare, Palette, Sparkles, Rocket } from "lucide-react"
import { BlurReveal } from "./ui/blur-reveal"

const steps = [
  {
    number: "01",
    title: "Narrative Extraction",
    description: "We forensically analyze your business objectives, target audience psychology, and core value proposition to establish the foundational storyline.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Structural Architecture",
    description: "We blueprint the entire presentation flow, engineering the cognitive pacing, tension, and resolution points for maximum audience engagement.",
    icon: Palette,
  },
  {
    number: "03",
    title: "Cinematic Execution",
    description: "We translate the architecture into a sensory-rich visual system, applying 3D lighting, custom typography, and fluid spatial transitions.",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "System Integration",
    description: "We deliver a performance-ready system complete with speaker cues, seamless animation triggers, and a comprehensive asset library.",
    icon: Rocket,
  },
]

export function ProcessTimeline() {
  return (
    <section id="process" className="relative py-32 lg:py-40">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <BlurReveal className="mb-20 text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            The Architecture
          </span>
          <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
            Systematic Visual Engineering
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            A meticulous four-phase framework designed to extract your core narrative and translate it into a high-fidelity visual experience.
          </p>
        </BlurReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-primary/50 via-primary/30 to-primary/50 lg:block" />

          {/* Steps */}
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isEven = index % 2 === 0

              return (
                <BlurReveal
                  key={step.number}
                  delay={index * 0.2}
                  className={`relative flex flex-col lg:flex-row ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  } items-center gap-8 lg:gap-0`}
                >
                  {/* Content Card */}
                  <div className={`w-full lg:w-1/2 ${isEven ? "lg:pr-16" : "lg:pl-16"}`}>
                    <div className="glass group rounded-3xl p-8 transition-all duration-500 hover:bg-secondary/30">
                      <div className="mb-6 flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 ring-1 ring-primary/30 transition-all duration-300 group-hover:bg-primary/30 group-hover:ring-primary/50">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-5xl font-bold text-primary/20 transition-colors duration-300 group-hover:text-primary/30">
                          {step.number}
                        </span>
                      </div>
                      <h3 className="mb-3 text-2xl font-semibold text-foreground">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Node */}
                  <div className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
                    <div className="relative flex h-5 w-5 items-center justify-center">
                      <div className="absolute h-5 w-5 animate-ping rounded-full bg-primary/30" />
                      <div className="h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden w-1/2 lg:block" />
                </BlurReveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
