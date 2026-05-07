"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface ScrollTextProps {
  children: React.ReactNode;
  className?: string;
}

export function ScrollText({ children, className = "" }: ScrollTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });

  // As user scrolls down past the text, it stretches, blurs, and fades
  const scale = useTransform(smoothProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(smoothProgress, [0, 0.8], [1, 0]);
  const blurRaw = useTransform(smoothProgress, [0, 1], [0, 10]);
  const filter = useTransform(blurRaw, (val) => `blur(${val}px)`);
  const y = useTransform(smoothProgress, [0, 1], [0, -50]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity, filter, y }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
