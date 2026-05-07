"use client"

import { Quote } from "lucide-react"
import { BlurReveal } from "./ui/blur-reveal"

const testimonials = [
  {
    quote: "They didn't just redesign our deck; they re-engineered our core message. The cinematic flow captured the room instantly. We closed a $45M round in under 14 days.",
    author: "Sarah Chen",
    role: "CEO, TechVenture AI",
    initials: "SC",
  },
  {
    quote: "The level of narrative polish is unparalleled. They possess a rare ability to distill complex global strategies into visual stories that command board-level authority.",
    author: "Marcus Wright",
    role: "Head of Strategy, Vertex Holdings",
    initials: "MW",
  },
  {
    quote: "Before them, our product launches felt generic. The spatial storytelling and cinematic pacing they introduced completely redefined how we launch products globally.",
    author: "Elena Rodriguez",
    role: "VP Marketing, Meridian Corp",
    initials: "ER",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <BlurReveal className="mb-20 text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Executive Endorsements
          </span>
          <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
            Voices of Industry Leaders
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            How our narrative architecture fundamentally changed the trajectory of global organizations.
          </p>
        </BlurReveal>

        {/* Testimonials Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <BlurReveal
              key={testimonial.author}
              delay={index * 0.15}
              className="group relative"
            >
              <div className="glass relative h-full rounded-3xl p-8 transition-all duration-500 hover:bg-secondary/30 hover:-translate-y-2">
                {/* Quote Icon */}
                <div className="mb-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 ring-1 ring-primary/30 transition-transform duration-500 group-hover:scale-110">
                    <Quote className="h-5 w-5 text-primary" />
                  </div>
                </div>

                {/* Quote Text */}
                <blockquote className="mb-8 text-lg leading-relaxed text-foreground">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="mt-auto flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/40 to-accent/30 text-sm font-semibold text-foreground">
                    {testimonial.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </div>

                {/* Decorative glow on hover */}
                <div className="absolute inset-0 -z-10 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 glow-accent" />
              </div>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
