"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

/* ─── Framer helpers ─── */
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
      /* Dark brown-to-black base so blobs composite well */
      style={{ background: "linear-gradient(135deg, #1a0a00 0%, #000 60%)" }}
    >
      {/* ── Animated gradient blobs ── */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {/* Large warm blob – drifts slowly */}
        <div className="absolute -right-32 -top-32 h-150 w-150 rounded-full bg-[#ff9f43]/10 blur-[140px] animate-drift" />
        {/* Deep brown blob – counter-drifts */}
        <div className="absolute -bottom-48 -left-32 h-125 w-125 rounded-full bg-accent-amber-dark/20 blur-[120px] animate-drift-slow" />
        {/* Small accent orb */}
        <div className="absolute left-1/3 top-1/4 h-60 w-60 rounded-full bg-[#ff9f43]/5 blur-[80px] animate-float" />
      </div>

      {/* ── Animated SVG wave layer ── */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden" aria-hidden>
        <div className="flex w-[200%] animate-wave-slide">
          <svg viewBox="0 0 1440 200" fill="none" className="w-1/2 shrink-0 opacity-15">
            <path
              d="M0 120C240 40 480 180 720 100C960 20 1200 160 1440 80V200H0Z"
              fill="url(#wg1)"
            />
            <defs>
              <linearGradient id="wg1" x1="0" y1="0" x2="1440" y2="0">
                <stop stopColor="#6b3f1f" />
                <stop offset="1" stopColor="#ff9f43" />
              </linearGradient>
            </defs>
          </svg>
          <svg viewBox="0 0 1440 200" fill="none" className="w-1/2 shrink-0 opacity-15">
            <path
              d="M0 120C240 40 480 180 720 100C960 20 1200 160 1440 80V200H0Z"
              fill="url(#wg2)"
            />
            <defs>
              <linearGradient id="wg2" x1="0" y1="0" x2="1440" y2="0">
                <stop stopColor="#6b3f1f" />
                <stop offset="1" stopColor="#ff9f43" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        {/* Second wave layer – slower, offset */}
        <div className="absolute bottom-0 left-0 flex w-[200%]" style={{ animation: "wave-slide 30s linear infinite reverse" }}>
          <svg viewBox="0 0 1440 160" fill="none" className="w-1/2 shrink-0 opacity-10">
            <path
              d="M0 80C360 160 720 0 1080 80C1260 120 1360 100 1440 60V160H0Z"
              fill="url(#wg3)"
            />
            <defs>
              <linearGradient id="wg3" x1="0" y1="0" x2="1440" y2="0">
                <stop stopColor="#ff9f43" />
                <stop offset="1" stopColor="#1a0a00" />
              </linearGradient>
            </defs>
          </svg>
          <svg viewBox="0 0 1440 160" fill="none" className="w-1/2 shrink-0 opacity-10">
            <path
              d="M0 80C360 160 720 0 1080 80C1260 120 1360 100 1440 60V160H0Z"
              fill="url(#wg4)"
            />
            <defs>
              <linearGradient id="wg4" x1="0" y1="0" x2="1440" y2="0">
                <stop stopColor="#ff9f43" />
                <stop offset="1" stopColor="#1a0a00" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* ── Floating decorative paper-plane ── */}
      <motion.div
        className="pointer-events-none absolute right-10 top-32 text-[#ff9f43]/20 md:right-24 md:top-40"
        animate={{ y: [0, -16, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      >
        <Send size={48} strokeWidth={1.2} />
      </motion.div>

      {/* ── Particle shimmer dots ── */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {[
          { top: "15%", left: "10%", delay: "0s" },
          { top: "25%", left: "80%", delay: "1s" },
          { top: "60%", left: "70%", delay: "0.5s" },
          { top: "75%", left: "20%", delay: "1.5s" },
          { top: "40%", left: "50%", delay: "2s" },
        ].map((dot, i) => (
          <div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-[#ff9f43] animate-shimmer"
            style={{ top: dot.top, left: dot.left, animationDelay: dot.delay }}
          />
        ))}
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 md:px-8">
        <motion.div
          className="max-w-3xl"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          {/* ── Main heading with glow + gradient + pulse ── */}
          <motion.h1
            variants={fadeUp}
            className="text-glow animate-subtle-pulse text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Design Ideas,{" "}
            {/* Gradient text: orange → cream */}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, #ff9f43, #ffe0b3)",
              }}
            >
              Develop System
            </span>{" "}
            and Deliver Transformation
          </motion.h1>

          {/* ── Subheading with softer glow ── */}
          <motion.p
            variants={fadeUp}
            className="text-glow-sm mt-6 max-w-xl text-lg leading-relaxed text-zinc-300"
          >
            From concept to launch, we empower businesses with cutting-edge digital
            solutions that drive real results and lasting growth.
          </motion.p>

          {/* ── Buttons with glow + scale hover ── */}
          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="btn-glow rounded-md px-8 text-sm font-semibold text-white shadow-lg"
              style={{
                background: "linear-gradient(135deg, #ff9f43, #c87b2e)",
              }}
            >
              <Link href="#contact">Book a Call</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="btn-glow rounded-md border-zinc-700 px-8 text-sm font-semibold text-white hover:border-[#ff9f43] hover:text-[#ff9f43]"
            >
              <Link href="#services">Get Services</Link>
            </Button>
          </motion.div>

          {/* ── Partner logos with parallax float ── */}
          <motion.div
            variants={fadeUp}
            className="mt-16"
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-zinc-500">
              Trusted by leading brands
            </p>
            <motion.div
              className="flex flex-wrap items-center gap-8 opacity-40"
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="flex h-8 w-20 items-center justify-center rounded bg-zinc-800/80 text-[10px] text-zinc-500 backdrop-blur-sm"
                >
                  Brand {i + 1}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
