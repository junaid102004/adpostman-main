"use client"
import { StarRatingInteractive } from "@/icons/MaterialSymbolsCalendarToday"
import { useState } from "react"

interface ProductRatingInteractiveProps {
  initialRating?: number
  onRatingChange?:any
}

export function ProductRatingInteractive({ initialRating = 0, onRatingChange}: ProductRatingInteractiveProps) {
  const [rating, setRating] = useState(initialRating)

  const handleRatingChange = (newRating: number) => {
    setRating(newRating)
 
    if (onRatingChange) {
      onRatingChange(newRating)
    }
  }

  return (
    <div className="flex items-center space-x-2">
      <StarRatingInteractive initialRating={rating} onRatingChange={handleRatingChange} />
      <span className="text-sm text-gray-600">({rating.toFixed(1)})</span>
    </div>
  )
}

