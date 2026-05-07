"use client"

import { BlurReveal } from "./ui/blur-reveal"

const metrics = [
  {
    value: "$1.2B",
    label: "Capital Secured",
    description: "Total investment generated through our strategic narrative frameworks",
  },
  {
    value: "250+",
    label: "Executive Keynotes",
    description: "C-suite presentations delivered across Fortune 500 boards",
  },
  {
    value: "94%",
    label: "Deal Win Rate",
    description: "Conversion success for pitch architectures we designed",
  },
  {
    value: "15min",
    label: "Cognitive Engagement",
    description: "Average sustained attention span achieved via our cinematic pacing",
  },
]

export function MetricsSection() {
  return (
    <section id="results" className="relative py-32 lg:py-40">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <BlurReveal className="mb-20 text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Impact By Design
          </span>
          <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
            Quantifiable Narrative Leverage
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We measure success not in aesthetic value, but in capital secured, deals closed, and paradigm shifts achieved.
          </p>
        </BlurReveal>

        {/* Metrics Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <BlurReveal
              key={metric.label}
              delay={index * 0.15}
              className="group glass rounded-3xl p-8 text-center transition-all duration-500 hover:bg-secondary/30 hover:scale-[1.02]"
            >
              {/* Value */}
              <div className="mb-4">
                <span className="text-glow bg-gradient-to-r from-primary to-accent bg-clip-text text-5xl font-bold text-transparent lg:text-6xl">
                  {metric.value}
                </span>
              </div>
              
              {/* Label */}
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {metric.label}
              </h3>
              
              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed">
                {metric.description}
              </p>
              
              {/* Decorative bottom border */}
              <div className="mt-6 h-1 w-12 mx-auto rounded-full bg-primary/30 transition-all duration-500 group-hover:w-20 group-hover:bg-primary/50" />
            </BlurReveal>
          ))}
        </div>

        {/* Clients Logos Section */}
        <BlurReveal delay={0.6} className="mt-24">
          <p className="mb-10 text-center text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Adopted by market-defining enterprises
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {["NEXUS", "VERTEX", "AURORA", "MERIDIAN", "ZENITH", "QUANTUM"].map((name) => (
              <div
                key={name}
                className="text-xl font-bold tracking-wider text-muted-foreground/40 transition-all duration-500 hover:text-foreground hover:scale-110 cursor-default"
              >
                {name}
              </div>
            ))}
          </div>
        </BlurReveal>
      </div>
    </section>
  )
}
