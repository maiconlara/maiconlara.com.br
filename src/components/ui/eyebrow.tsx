import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: string;
  index?: string;
  className?: string;
}

export function Eyebrow({ children, index, className }: EyebrowProps) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 text-fg-muted", className)}>
      {index ? <span className="text-link">{index}</span> : null}
      {index ? <span aria-hidden="true" className="h-px w-6 bg-line-strong/40" /> : null}
      {children}
    </p>
  );
}
