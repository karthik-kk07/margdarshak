import { cn } from "@/lib/utils";

export function MargdarshakLogo({ className }: { className?: string }) {
  return (
    <div className={cn("font-bold text-2xl tracking-tighter text-gradient bg-gradient-to-r from-orange-400 via-yellow-400 to-green-400", className)}>
      MARGDARSHAK
    </div>
  );
}
