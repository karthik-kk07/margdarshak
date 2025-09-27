import { cn } from "@/lib/utils";

export function MargdarshakLogo({ className }: { className?: string }) {
  return (
    <div className={cn("font-bold text-2xl tracking-tighter", className)}>
      MARGDARSHAK
    </div>
  );
}
