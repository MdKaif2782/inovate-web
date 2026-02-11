"use client";

import { type ReactNode } from "react";
import { motion, type Variant } from "framer-motion";

/**
 * SectionReveal – wraps any content and fades / slides it in
 * when it enters the viewport. Uses Framer Motion's whileInView.
 *
 * direction: which side the element slides from
 * delay: stagger delay in seconds
 */

interface SectionRevealProps {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  className?: string;
  /** Distance in px the element travels */
  distance?: number;
  once?: boolean;
}

const directionOffsets: Record<string, { x: number; y: number }> = {
  up: { x: 0, y: 40 },
  down: { x: 0, y: -40 },
  left: { x: 40, y: 0 },
  right: { x: -40, y: 0 },
};

export default function SectionReveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
  distance = 40,
  once = true,
}: SectionRevealProps) {
  const offset = directionOffsets[direction] ?? directionOffsets.up;
  const scale = distance / 40; // scale offset relative to default 40

  const hidden: Variant = {
    opacity: 0,
    x: offset.x * scale,
    y: offset.y * scale,
  };

  const visible: Variant = {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1] as const,
      delay,
    },
  };

  return (
    <motion.div
      initial={hidden}
      whileInView={visible}
      viewport={{ once, amount: 0.15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
