import Image from "next/image";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
}

export default function ProjectCard({ title, description, image }: ProjectCardProps) {
  return (
    <div className="group min-w-75 shrink-0 overflow-hidden rounded-xl border border-white/5 bg-zinc-900/60 transition-all duration-300 hover:border-accent-amber/20 sm:min-w-87.5">
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
      </div>
      <div className="p-5">
        <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
        <p className="mb-4 text-sm leading-relaxed text-zinc-400">{description}</p>
        <Button
          variant="outline"
          size="sm"
          className="rounded-md border-zinc-700 text-xs font-medium text-white hover:border-accent-amber hover:text-accent-amber"
        >
          View Project
        </Button>
      </div>
    </div>
  );
}
