"use client"

import { ArrowUpRight } from "lucide-react"
import { BlurReveal } from "./ui/blur-reveal"
import { InteractiveCard } from "./ui/interactive-card"

const projects = [
  {
    id: 1,
    title: "Quantum AI Funding Narrative",
    client: "TechVenture AI",
    category: "Startup Pitch",
    description: "Engineered a $45M Series B narrative by translating complex neural network architectures into a compelling executive vision.",
    colors: ["bg-primary/40", "bg-accent/30", "bg-primary/20"],
  },
  {
    id: 2,
    title: "Global Enterprise Transformation",
    client: "Meridian Corp",
    category: "Corporate",
    description: "Architected a cinematic annual report that repositioned their market strategy for stakeholders across 12 countries.",
    colors: ["bg-accent/40", "bg-primary/30", "bg-accent/20"],
  },
  {
    id: 3,
    title: "Flagship Cinematic Reveal",
    client: "Lumina Studios",
    category: "Keynote",
    description: "Designed a sensory-rich keynote experience that seamlessly blended live product demos with immersive spatial storytelling.",
    colors: ["bg-primary/30", "bg-accent/40", "bg-primary/25"],
  },
  {
    id: 4,
    title: "Strategic Board Vision",
    client: "Vertex Holdings",
    category: "Strategy",
    description: "Distilled a 5-year macro-economic shift into a 15-minute high-impact visual strategy that drove unanimous board approval.",
    colors: ["bg-accent/35", "bg-primary/35", "bg-accent/25"],
  },
]

export function FeaturedProjects() {
  return (
    <section id="work" className="relative py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <BlurReveal className="mb-20 max-w-2xl">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Featured Work
          </span>
          <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
            Narratives That Architect Influence
          </h2>
          <p className="text-lg text-muted-foreground">
            We don&apos;t just design slides. We engineer visual communication systems that compel action and command attention in high-stakes environments.
          </p>
        </BlurReveal>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <BlurReveal
              key={project.id}
              delay={index * 0.15}
              className="group relative cursor-pointer"
            >
              <InteractiveCard className="h-full">
                <div className="glass relative overflow-hidden rounded-3xl p-2 transition-all duration-500 hover:bg-secondary/30">
                  {/* Project Preview */}
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-secondary/50" style={{ transform: "translateZ(30px)" }}>
                    {/* Slide Image */}
                    <div className="absolute inset-4 flex flex-col justify-between overflow-hidden rounded-xl bg-card/80 transition-transform duration-500 group-hover:scale-[1.02]">
                      <img 
                        src={`/api/image/${project.id}`} 
                        alt={project.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      <div className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
                        View Project
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="flex items-start justify-between p-6" style={{ transform: "translateZ(40px)" }}>
                    <div>
                      <span className="mb-2 inline-block text-xs font-medium uppercase tracking-wider text-primary">
                        {project.category}
                      </span>
                      <h3 className="mb-1 text-xl font-semibold text-foreground">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {project.client}
                      </p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/50 transition-all duration-500 group-hover:bg-primary/20 group-hover:scale-110">
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all duration-500 group-hover:text-primary group-hover:rotate-45" />
                    </div>
                  </div>
                </div>
              </InteractiveCard>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
