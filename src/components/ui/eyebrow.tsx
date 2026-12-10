import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: string;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return <p className={cn("eyebrow text-fg-muted", className)}>{children}</p>;
}
