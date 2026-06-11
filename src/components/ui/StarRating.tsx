import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function StarRating({
  rating,
  className,
}: {
  rating: number
  className?: string
}) {
  return (
    <div
      className={cn('flex items-center gap-0.5', className)}
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            'h-4 w-4',
            i < Math.round(rating)
              ? 'fill-gold-500 text-gold-500'
              : 'fill-cream-300 text-cream-300',
          )}
        />
      ))}
    </div>
  )
}
