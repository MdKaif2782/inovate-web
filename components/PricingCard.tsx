import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export default function PricingCard({
  name,
  price,
  description,
  features,
  cta,
  highlighted = false,
}: PricingCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-xl border p-8 transition-all duration-300 ${
        highlighted
          ? "border-accent-amber bg-linear-to-b from-accent-amber/10 to-zinc-900/80 shadow-xl shadow-accent-amber/10"
          : "border-white/5 bg-zinc-900/60 hover:border-white/10"
      }`}
    >
      {highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent-amber px-4 py-1 text-xs font-semibold text-white">
          Most Popular
        </div>
      )}

      <h3 className="text-lg font-semibold text-white">{name}</h3>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="text-4xl font-bold text-white">{price}</span>
        {price !== "Custom Quote" && (
          <span className="text-sm text-zinc-500">/project</span>
        )}
      </div>
      <p className="mt-2 text-sm text-zinc-400">{description}</p>

      <hr className="my-6 border-white/5" />

      <ul className="mb-8 flex-1 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
            <Check size={16} className="mt-0.5 shrink-0 text-accent-amber" />
            {feature}
          </li>
        ))}
      </ul>

      <Button
        className={`w-full rounded-md text-sm font-semibold ${
          highlighted
            ? "bg-accent-amber text-white shadow-lg shadow-accent-amber/25 hover:bg-accent-amber-light"
            : "bg-zinc-800 text-white hover:bg-zinc-700"
        }`}
      >
        {cta}
      </Button>
    </div>
  );
}
