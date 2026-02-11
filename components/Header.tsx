"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Work", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Meet the Team", href: "#testimonials" },
  { label: "Career", href: "#career" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#home");

  /* ── Intersection Observer: highlight nav link for visible section ── */
  const handleIntersect = useCallback((entries: IntersectionObserverEntry[]) => {
    // Pick the entry with the highest intersection ratio
    const visible = entries
      .filter((e) => e.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

    if (visible.length > 0) {
      const id = visible[0].target.id;
      if (id) setActiveSection(`#${id}`);
    }
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: "-20% 0px -60% 0px", // trigger when section is near center
      threshold: [0, 0.25, 0.5],
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [handleIntersect]);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo.svg"
            alt="Innovate logo"
            width={120}
            height={28}
            priority
            className="h-7 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-accent-amber"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {link.label}
                {/* Active indicator dot */}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent-amber" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="hidden lg:block">
          <Button
            asChild
            className="group relative overflow-hidden rounded-full border border-accent-amber/40 bg-accent-amber/10 px-6 text-sm font-semibold text-white backdrop-blur-lg transition-all duration-300 hover:border-accent-amber/70 hover:bg-accent-amber/20 hover:shadow-[0_0_20px_rgba(255,159,67,0.3)] hover:scale-105"
          >
            <Link href="#contact" className="flex items-center gap-2">
              {/* Animated shine sweep */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Contact Us</span>
            </Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="text-white lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-white/5 bg-black/95 px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? "text-accent-amber"
                      : "text-zinc-400 hover:text-white"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <Button
              asChild
              className="group relative mt-2 w-full overflow-hidden rounded-full border border-accent-amber/40 bg-accent-amber/10 text-sm font-semibold text-white backdrop-blur-lg transition-all duration-300 hover:border-accent-amber/70 hover:bg-accent-amber/20 hover:shadow-[0_0_20px_rgba(255,159,67,0.3)]"
            >
              <Link href="#contact" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2">
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">Contact Us</span>
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
