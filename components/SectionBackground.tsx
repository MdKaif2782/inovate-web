"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * SectionBackground – renders a dynamic, scroll-reactive background
 * behind any section. Each variant gives a different feel so the page
 * never looks like flat black.
 *
 * Variants:
 *  "ember"   – warm amber/brown drifting blobs
 *  "nebula"  – cooler amber with offset orbs
 *  "grid"    – subtle grid overlay + single orb
 *  "aurora"  – wide horizontal gradient band that shifts on scroll
 *  "minimal" – single soft orb, very subtle
 */

type Variant = "ember" | "nebula" | "grid" | "aurora" | "minimal";

interface SectionBackgroundProps {
  variant?: Variant;
  /** Extra Tailwind classes on the wrapper */
  className?: string;
}

export default function SectionBackground({
  variant = "ember",
  className = "",
}: SectionBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax values driven by scroll
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3]);

  return (
    <div
      ref={ref}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      {/* ── Ember: two drifting blobs ── */}
      {variant === "ember" && (
        <motion.div style={{ opacity }} className="absolute inset-0">
          <motion.div
            style={{ y: y1 }}
            className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#ff9f43]/8 blur-[120px] animate-drift"
          />
          <motion.div
            style={{ y: y2 }}
            className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#6b3f1f]/15 blur-[100px] animate-drift-slow"
          />
        </motion.div>
      )}

      {/* ── Nebula: offset orbs with different hues ── */}
      {variant === "nebula" && (
        <motion.div style={{ opacity }} className="absolute inset-0">
          <motion.div
            style={{ y: y1 }}
            className="absolute left-1/4 top-10 h-[350px] w-[350px] rounded-full bg-[#ff9f43]/6 blur-[100px] animate-drift"
          />
          <motion.div
            style={{ y: y2 }}
            className="absolute -right-20 bottom-0 h-[300px] w-[300px] rounded-full bg-[#c87b2e]/10 blur-[90px] animate-drift-slow"
          />
          <motion.div
            style={{ y: y1 }}
            className="absolute left-2/3 top-1/3 h-[200px] w-[200px] rounded-full bg-[#ffe0b3]/5 blur-[80px] animate-float"
          />
        </motion.div>
      )}

      {/* ── Grid: dot-grid overlay + single orb ── */}
      {variant === "grid" && (
        <motion.div style={{ opacity }} className="absolute inset-0">
          {/* Dot grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #ff9f43 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <motion.div
            style={{ y: y1 }}
            className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff9f43]/5 blur-[120px] animate-drift"
          />
        </motion.div>
      )}

      {/* ── Aurora: wide horizontal gradient band ── */}
      {variant === "aurora" && (
        <motion.div style={{ opacity }} className="absolute inset-0">
          <motion.div
            className="animate-mesh absolute -top-20 left-0 right-0 h-75 rounded-full opacity-30"
            style={{
              y: y1,
              background:
                "linear-gradient(120deg, #1a0a00 0%, #6b3f1f 25%, #ff9f43 50%, #1a0a00 75%, #6b3f1f 100%)",
              backgroundSize: "400% 400%",
            }}
          />
          <motion.div
            style={{ y: y2 }}
            className="absolute bottom-0 left-0 right-0 h-50 rounded-full bg-accent-amber/8 blur-[100px] animate-drift-slow"
          />
        </motion.div>
      )}

      {/* ── Minimal: single soft orb ── */}
      {variant === "minimal" && (
        <motion.div style={{ opacity }} className="absolute inset-0">
          <motion.div
            style={{ y: y1 }}
            className="absolute left-1/2 top-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff9f43]/4 blur-[140px] animate-drift-slow"
          />
        </motion.div>
      )}
    </div>
  );
}
