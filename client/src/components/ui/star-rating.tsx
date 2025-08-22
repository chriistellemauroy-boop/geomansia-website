import { useState } from "react";

interface StarRatingProps {
  rating: number;
  onRatingChange: (rating: number) => void;
  size?: "sm" | "md" | "lg";
}

export default function StarRating({ rating, onRatingChange, size = "md" }: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState(0);

  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl"
  };

  return (
    <div className="flex space-x-1 py-3">
      {[1, 2, 3, 4, 5].map((star) => (
        <i
          key={star}
          className={`fas fa-star ${sizeClasses[size]} cursor-pointer transition-colors duration-300 ${
            star <= (hoverRating || rating) 
              ? 'text-mystical-gold' 
              : 'text-mystical-cream/30'
          }`}
          onClick={() => onRatingChange(star)}
          onMouseEnter={() => setHoverRating(star)}
          onMouseLeave={() => setHoverRating(0)}
          data-testid={`star-${star}`}
        />
      ))}
    </div>
  );
}
