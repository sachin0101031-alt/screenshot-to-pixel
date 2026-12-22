import { portrait } from "@/lib/media";
import { cn } from "@/lib/utils";

export function Portrait({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden bg-ivory-deep", className)}>
      <img
        src={portrait.src}
        alt={compact ? "" : portrait.alt}
        loading={compact ? "eager" : "lazy"}
        decoding="async"
        width={694}
        height={918}
        className="absolute inset-0 h-full w-full object-cover object-[50%_12%]"
      />
    </div>
  );
}
