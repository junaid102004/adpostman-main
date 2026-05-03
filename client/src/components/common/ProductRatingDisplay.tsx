import { StarRatingDisplay } from "@/icons/MaterialSymbolsCalendarToday"

interface ProductRatingDisplayProps {
  rating: number
}

export function ProductRatingDisplay({ rating }: ProductRatingDisplayProps) {
  return (
    <div className="flex items-center space-x-2">
      <StarRatingDisplay rating={rating} />
      <span className="text-sm text-gray-600">({rating?.toFixed(1)})</span>
    </div>
  )
}

