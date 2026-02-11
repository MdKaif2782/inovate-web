interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
}

export default function ProcessStep({ number, title, description }: ProcessStepProps) {
  return (
    <div className="group relative flex gap-6">
      {/* Step number + line */}
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent-amber bg-accent-amber/10 text-sm font-bold text-accent-amber transition-colors group-hover:bg-accent-amber group-hover:text-white">
          {number}
        </div>
        <div className="mt-2 h-full w-px bg-linear-to-b from-accent-amber/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="pb-12">
        <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
        <p className="text-sm leading-relaxed text-zinc-400">{description}</p>
      </div>
    </div>
  );
}
