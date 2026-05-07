"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface BlurRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

export function BlurReveal({
  children,
  className = "",
  delay = 0,
  duration = 1,
  yOffset = 20,
}: BlurRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, filter: "blur(10px)", y: yOffset }}
      animate={
        isInView
          ? { opacity: 1, filter: "blur(0px)", y: 0 }
          : { opacity: 0, filter: "blur(10px)", y: yOffset }
      }
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.25, 0.4, 0.1, 1], // Cinematic ease-out
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
