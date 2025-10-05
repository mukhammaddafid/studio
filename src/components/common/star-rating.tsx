import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

export function StarRating({ rating, className }: { rating: number; className?: string }) {
  const roundedRating = Math.round(rating);
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={cn(
            'h-4 w-4 text-yellow-400',
            i < roundedRating ? 'fill-yellow-400' : 'fill-muted'
          )}
        />
      ))}
    </div>
  );
}
