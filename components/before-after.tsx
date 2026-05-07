"use client"

import React, { useState } from "react"
import { BlurReveal } from "./ui/blur-reveal"

export function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50)

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value))
  }

  return (
    <section className="relative py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <BlurReveal className="mb-20 text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Visual Alchemy
          </span>
          <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
            The Cinematic Delta
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Slide the lens to witness how raw data is elevated into an immersive strategic narrative.
          </p>
        </BlurReveal>

        {/* Comparison Slider */}
        <BlurReveal delay={0.2} className="mx-auto max-w-5xl">
          <div className="glass relative overflow-hidden rounded-3xl p-3">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-secondary/30">
              {/* Before Slide (Generic/Basic) */}
              <div 
                className="absolute inset-0 bg-card/90"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img 
                  src="/api/image/before" 
                  alt="Generic slide before" 
                  className="h-full w-full object-cover"
                />
                
                {/* Before Label */}
                <div className="absolute bottom-6 left-6 rounded-full bg-muted/80 px-4 py-2 backdrop-blur-sm">
                  <span className="text-sm font-medium text-muted-foreground">Before</span>
                </div>
              </div>

              {/* After Slide (Premium/Elevated) */}
              <div 
                className="absolute inset-0"
                style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
              >
                <img 
                  src="/api/image/after" 
                  alt="Premium slide after" 
                  className="h-full w-full object-cover"
                />
                
                {/* After Label */}
                <div className="absolute bottom-6 right-6 rounded-full bg-primary/20 px-4 py-2 ring-1 ring-primary/30 backdrop-blur-sm">
                  <span className="text-sm font-medium text-primary">After</span>
                </div>
              </div>

              {/* Slider Handle */}
              <div 
                className="absolute top-0 bottom-0 w-1 cursor-ew-resize bg-foreground/80"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-foreground shadow-lg">
                  <div className="flex gap-0.5">
                    <div className="h-4 w-0.5 rounded-full bg-background" />
                    <div className="h-4 w-0.5 rounded-full bg-background" />
                  </div>
                </div>
              </div>

              {/* Hidden Range Input */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={handleSliderChange}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>

          {/* Instructions */}
          <BlurReveal delay={0.4}>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Drag to reveal the narrative transformation
            </p>
          </BlurReveal>
        </BlurReveal>
      </div>
    </section>
  )
}
