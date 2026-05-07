"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { MagneticButton } from "./ui/magnetic-button"

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "glass-strong py-4" : "py-6"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 ring-1 ring-primary/30 transition-all duration-300 group-hover:bg-primary/30 group-hover:ring-primary/50">
            <span className="text-lg font-bold text-foreground">E</span>
            <div className="absolute inset-0 rounded-lg bg-primary/20 blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
          <span className="text-xl font-semibold tracking-tight text-foreground">
            ELEVATE
          </span>
        </a>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          {["Work", "Process", "Results", "Testimonials"].map((item) => (
            <MagneticButton key={item} intensity={0.1}>
              <a
                href={`#${item.toLowerCase()}`}
                className="relative text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground inline-block px-2 py-1"
              >
                {item}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 hover:w-full" />
              </a>
            </MagneticButton>
          ))}
        </div>

        {/* CTA Button */}
        <MagneticButton intensity={0.2}>
          <a
            href="#contact"
            className="group relative overflow-hidden rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 inline-block"
          >
            <div className="absolute inset-0 rounded-full bg-primary/20 ring-1 ring-primary/30 transition-all duration-300 group-hover:bg-primary/30 group-hover:ring-primary/50" />
            <div className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 glow-accent" />
            <span className="relative text-foreground">Start Project</span>
          </a>
        </MagneticButton>
      </div>
    </motion.nav>
  )
}
