"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface SceneProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function Scene({ children, className = "", id }: SceneProps) {
  const ref = useRef<HTMLElement>(null);
  
  // Track this section's position in the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Apply a spring to the scroll progress for cinematic inertia
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 20,
    stiffness: 70,
    mass: 0.5,
  });

  // Camera movement logic (Z-axis scale, opacity, blur)
  // 0 -> 0.3: Entering viewport from bottom
  // 0.3 -> 0.7: Center of viewport (focus)
  // 0.7 -> 1.0: Leaving viewport from top
  const scale = useTransform(smoothProgress, [0, 0.4, 0.6, 1], [0.8, 1, 1, 1.1]);
  const opacity = useTransform(smoothProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);
  const blurRaw = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [20, 0, 0, 20]);
  
  // Custom transform to map the numeric blur to a CSS filter string
  const filter = useTransform(blurRaw, (val) => `blur(${val}px)`);

  return (
    <motion.section
      id={id}
      ref={ref}
      style={{ scale, opacity, filter }}
      className={`relative w-full origin-center will-change-transform ${className}`}
    >
      {children}
    </motion.section>
  );
}
