"use client"

import { Twitter, Linkedin, Dribbble, Instagram } from "lucide-react"
import { BlurReveal } from "./ui/blur-reveal"

const socialLinks = [
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "Dribbble", icon: Dribbble, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
]

const footerLinks = [
  {
    title: "Work",
    links: ["Portfolio", "Case Studies", "Testimonials"],
  },
  {
    title: "Services",
    links: ["Narrative Strategy", "Executive Keynotes", "Series A/B Decks", "Board Presentations"],
  },
  {
    title: "Company",
    links: ["About", "Process", "Contact"],
  },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-background/50">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <BlurReveal className="lg:col-span-4">
            <a href="#" className="group mb-6 inline-flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 ring-1 ring-primary/30 transition-all duration-300 group-hover:bg-primary/30 group-hover:ring-primary/50">
                <span className="text-lg font-bold text-foreground">E</span>
              </div>
              <span className="text-xl font-semibold tracking-tight text-foreground">
                ELEVATE
              </span>
            </a>
            <p className="mb-6 max-w-sm text-sm text-muted-foreground leading-relaxed">
              High-end visual communication and strategic narrative design for executives, startups, and industry visionaries.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/50 text-muted-foreground transition-all duration-500 hover:bg-primary/20 hover:text-primary hover:scale-110"
                    aria-label={social.name}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </BlurReveal>

          {/* Links Columns */}
          <div className="grid grid-cols-3 gap-8 lg:col-span-8 lg:gap-12">
            {footerLinks.map((column, index) => (
              <BlurReveal key={column.title} delay={0.2 + index * 0.1}>
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
                  {column.title}
                </h3>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </BlurReveal>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <BlurReveal delay={0.6}>
          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 lg:flex-row">
            <p className="text-sm text-muted-foreground">
              © 2026 ELEVATE. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="transition-colors hover:text-primary">Privacy</a>
              <a href="#" className="transition-colors hover:text-primary">Terms</a>
              <a href="#" className="transition-colors hover:text-primary">Cookies</a>
            </div>
          </div>
        </BlurReveal>
      </div>
    </footer>
  )
}
