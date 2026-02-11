import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
  return (
    <div className="group relative rounded-xl border border-white/5 bg-zinc-900/60 p-6 backdrop-blur-sm transition-all duration-300 hover:border-accent-amber/30 hover:bg-zinc-900/80 hover:shadow-lg hover:shadow-accent-amber/5">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent-amber/10 text-accent-amber transition-colors group-hover:bg-accent-amber/20">
        <Icon size={24} />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
      <p className="mb-4 text-sm leading-relaxed text-zinc-400">{description}</p>
      <Link
        href="#"
        className="inline-flex items-center text-sm font-medium text-accent-amber transition-colors hover:text-accent-amber-light"
      >
        Details
        <svg
          className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
}
