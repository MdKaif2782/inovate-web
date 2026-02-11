import Image from "next/image";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
  image: string;
  rating: number;
}

export default function TestimonialCard({
  name,
  role,
  text,
  image,
  rating,
}: TestimonialCardProps) {
  return (
    <div className="rounded-xl border border-white/5 bg-zinc-900/60 p-6 transition-all duration-300 hover:border-white/10">
      <div className="mb-4 flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? "fill-accent-amber text-accent-amber" : "text-zinc-700"}
          />
        ))}
      </div>
      <p className="mb-6 text-sm leading-relaxed text-zinc-400">&ldquo;{text}&rdquo;</p>
      <div className="flex items-center gap-3">
        <div className="relative h-10 w-10 overflow-hidden rounded-full">
          <Image src={image} alt={name} fill className="object-cover" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{name}</p>
          <p className="text-xs text-zinc-500">{role}</p>
        </div>
      </div>
    </div>
  );
}
