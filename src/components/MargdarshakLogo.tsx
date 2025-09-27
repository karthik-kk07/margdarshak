import { cn } from "@/lib/utils";

export function MargdarshakLogo({ className }: { className?: string }) {
  const colors = {
    M: 'from-[#FF9933] to-[#FF9933]', // Saffron
    A: 'from-[#FFB366] to-[#FFB366]', // Lighter Saffron
    R: 'from-[#2C3E50] to-[#2C3E50]', // Dark Blue
    G: 'from-[#138808] to-[#138808]', // Green
    D: 'from-[#4A90E2] to-[#4A90E2]', // Bright Blue
    S: 'from-[#FF9933] to-[#FF9933]', // Saffron
    H: 'from-[#138808] to-[#138808]', // Green
    K: 'from-[#2C3E50] to-[#2C3E50]', // Dark Blue
  };

  const letters = "MARGDARSHAK".split('');

  return (
    <div className={cn("flex items-center", className)}>
      <span className="sr-only">MARGDARSHAK</span>
      {letters.map((letter, index) => {
        const colorClass = colors[letter as keyof typeof colors] || 'from-foreground to-foreground';
        return (
          <span
            key={index}
            className={`text-2xl font-bold tracking-tighter bg-gradient-to-r text-gradient ${colorClass}`}
          >
            {letter}
          </span>
        );
      })}
    </div>
  );
}
